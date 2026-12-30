import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Mission, MissionDifficulty } from '../../../core/models/mission.model';
import { DatePipe } from '@angular/common';
import { MissionService } from '../../../core/services/mission.service';
import { CharacterService } from '../../../core/services/character.service';
import { LevelUpService } from '../../../core/services/level-up.service';
import { CATEGORIES, DIFFICULTIES, DIFFICULTY_LABELS, DIFFICULTY_XP, STAT_LABELS, STATUS_LABELS } from '../../../core/models/labels';

type Tab = 'Active' | 'Completed' | 'All'

interface GoalView {
  goal: Mission;
  steps: Mission[];
  done: number;
  total: number;
  percent: number;
  canComplete: boolean;
  overdue: boolean;
}

@Component({
  imports: [DatePipe],
  selector: 'app-goals',
  styleUrl: './goals.scss',
  templateUrl: './goals.html',
})
export class Goals implements OnInit {
  private missionService = inject(MissionService);
  private charactersService = inject(CharacterService);
  private levelUpService = inject(LevelUpService);

  readonly statLabels = STAT_LABELS;
  readonly difficultyLabels = DIFFICULTY_LABELS;
  readonly difficultyXp = DIFFICULTY_XP;
  readonly difficulties = DIFFICULTIES;

  readonly tabs: { value: Tab; label: string }[] = [
    { value: 'Active', label: 'Actives'},
    { value: 'Completed', label: 'Completed'},
    { value: 'All', label: 'All'},
  ]

  missions = signal<Mission[]>([]);
  tab = signal<Tab>('Active');
  expanded = signal<Set<number>>(new Set());
  loading = signal(false);
  busyId = signal<number | null>(null);
  error = signal('');
  notice = signal('');
  private noticeTimer?: ReturnType<typeof setTimeout>;

  /** Goals (missions without parent) with their steps */
  goals = computed<GoalView[]>(() => {
    const all = this.missions();
    const tab = this.tab();
 
    const stepsByParent = new Map<number, Mission[]>();
    for (const m of all) {
      if (m.parentMissionId !== null) {
        const list = stepsByParent.get(m.parentMissionId) ?? [];
        list.push(m);
        stepsByParent.set(m.parentMissionId, list);
      }
    }

    return all
      .filter(m => m.parentMissionId === null)
      .filter(m => tab === 'All' || m.status === tab)
      .map(goal => {
        const steps = (stepsByParent.get(goal.id) ?? []).sort(
          (a, b) =>
          (a.status === 'Active' ? 0 : 1) - (b.status === 'Active' ? 0 : 1) ||
          a.createdAt.localeCompare(b.createdAt)
        );
        const done = steps.filter(s => s.status === 'Completed').length;
        const total = steps.length;
        const percent = total > 0
          ? Math.round((done / total) * 100)
          : goal.status === 'Completed' ? 100 : 0;
        
        return {
          goal,
          steps,
          done,
          total, 
          percent,
          canComplete: goal.status === 'Active' && steps.every(s => s.status !== 'Active'),
          overdue: goal.status === 'Active' && !!goal.dueDate && new Date(goal.dueDate) < new Date()
        };
      });
  });
  
  /** General percentage of the year (it not depends on the selected tab) */
  summary = computed(() => {
    const all = this.missions();
    const goals = all.filter(m => m.parentMissionId === null);
    const steps = all.filter(m => m.parentMissionId !== null);
    const goalsDone = goals.filter(g => g.status === 'Completed').length;

    return {
      goals: goals.length,
      goalsDone,
      steps: steps.length,
      stepsDone: steps.filter(s => s.status === 'Completed').length,
      percent: goals.length ? Math.round((goalsDone / goals.length) * 100) : 0
    };
  });

  byCategory = computed(() => {
    const goals = this.missions().filter(m => m.parentMissionId === null);

    return CATEGORIES.map(c => {
      const inCategory = goals.filter(g => g.category === c);
      const done = inCategory.filter(g => g.status === 'Completed').length;
      
      return {
        label: STAT_LABELS[c],
        total: inCategory.length,
        done,
        percent: inCategory.length ? Math.round((done / inCategory.length) * 100) : 0
      };
    }).filter(c => c.total > 0)
  });

  ngOnInit(): void {
    this.refresh();
  }

  refresh() {
    this.loading.set(true);
    this.error.set('');
    this.missionService.list({}).subscribe({
      next: list => {
        this.missions.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Goals cannot be loaded');
      }
    });
  }

  isOpen(id: number) {
    return this.expanded().has(id);
  }

  toggle(id: number) {
    this.expanded.update(s => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  addStep(goal: Mission, input: HTMLInputElement, select: HTMLSelectElement) {
    const title = input.value.trim();
    if (title.length < 3) {
      this.error.set('The steps needs at least 3 characters.');
      return;
    }

    this.error.set('');
    this.missionService.create({
      title,
      category: goal.category,
      difficulty: select.value as MissionDifficulty,
      parentMissionId: goal.id
    }).subscribe({
      next: () => {
        input.value = '';
        this.expanded.update(s => new Set(s).add(goal.id));
        this.refresh();
      },
      error: e => this.error.set(e.error?.message ?? 'The step cannot be added.')
    });
  }

  /** Works for steps and goals */
  complete(m: Mission) {
    if (this.busyId() !== null) return;

    this.busyId.set(m.id);
    this.error.set('');

    this.missionService.complete(m.id).subscribe({
      next: r => {
        this.busyId.set(null);
        this.charactersService.character.set(r.character);

        if (r.leveledUp) this.levelUpService.show(r.newLevel);

        this.showNotice(
          r.leveledUp
            ? `🎉 +${r.xpGained} XP. New level reached! ${r.newLevel}!`
            : `✅ +${r.xpGained} XP`
        );
        this.refresh();
      },
      error: e => {
        this.busyId.set(null);
        this.error.set(e.error?.message ?? 'Unable to complete it.');
      }
    });
  }

  remove(m: Mission, stepCount = 0) {
    const extra = stepCount > 0 ? ` We will also delete ${stepCount} step(s).` : '';
    if (!window.confirm(`Delete "${m.title}"?${extra}`)) return;

    this.missionService.delete(m.id).subscribe({
      next: () => this.refresh(),
      error: () => this.error.set('Unable to deleted it.')
    });
  }

  private showNotice(text: string) {
    clearTimeout(this.noticeTimer);
    this.notice.set(text);
    this.noticeTimer = setTimeout(() => this.notice.set(''), 5000);
  }
}
