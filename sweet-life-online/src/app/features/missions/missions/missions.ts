import { DatePipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MissionService } from '../../../core/services/mission.service';
import { CharacterService } from '../../../core/services/character.service';
import { CATEGORIES, DIFFICULTIES, STAT_LABELS, DIFFICULTY_LABELS, DIFFICULTY_XP, STATUS_LABELS } from '../../../core/models/labels';
import { MissionStatus, Mission } from '../../../core/models/mission.model';
import { StatType } from '../../../core/models/character.model';
import { LevelUpService } from '../../../core/services/level-up.service';

@Component({
  imports: [ ReactiveFormsModule, DatePipe],
  selector: 'app-missions',
  styleUrl: './missions.scss',
  templateUrl: './missions.html',
})
export class Missions implements OnInit {
  private formBuilder = inject(FormBuilder);
  private missionService = inject(MissionService);
  private charactersService = inject(CharacterService);
  private levelUp = inject(LevelUpService);
  

  readonly categories = CATEGORIES;
  readonly difficulties = DIFFICULTIES;
  readonly statLabels = STAT_LABELS;
  readonly difficultyLabels = DIFFICULTY_LABELS;
  readonly difficultyXp = DIFFICULTY_XP;
  readonly statusLabels = STATUS_LABELS;

  readonly statusFilters: { value: MissionStatus | ''; label: string }[] = [
    { value: 'Active', label: 'Actives' },
    { value: 'Completed', label: 'Completed' },
    { value: '', label: 'All' }
  ]

  completingId = signal<number | null>(null);
  missions = signal<Mission[]>([]);
  parentOptions = signal<Mission[]>([]); // Active missions which can get steps.
  loading = signal(false);
  saving = signal(false);
  showForm = signal(false);
  error = signal('');
  notice = signal('');

  // Revisar el setTimeout
  private noticeTimer?: ReturnType<any>;

  filters = this.formBuilder.nonNullable.group({
    status: ['Active' as MissionStatus | '' ],
    category: ['' as StatType | '' ],
  });

  form = this.formBuilder.nonNullable.group({
    title: [ '', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    description: [ '', Validators.maxLength(500)],
    category: ['Health' as StatType],
    difficulty: ['Medium' as 'Easy' | 'Medium' | 'Hard' | 'Epic'],
    dueDate: [''],
    parentMissionId: this.formBuilder.control<number | null>(null)
  });

  get title() { return this.form.controls.title; }
  get selectedDifficulty() { return this.form.controls.difficulty.value }

  ngOnInit(): void {
    this.refresh();
    this.loadParents();
    this.filters.valueChanges.subscribe(() => this.refresh());
  }
  
  refresh() {
    this.loading.set(true);
    this.error.set('');
    this.missionService.list(this.filters.getRawValue()).subscribe({
      next: list => {
        this.missions.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Unable to load the missions');
      }
    })
  }

  hasPendingSteps(m: Mission): boolean {
    return m.subMissionsCompleted < m.subMissionsTotal;
  }

  private loadParents() {
    this.missionService.list({ status: 'Active' }).subscribe({
      next: list => this.parentOptions.set(list.filter(mission => mission.parentMissionId == null))
    });
  }

  parentTitle(mission: Mission): string | null {
    if(mission.parentMissionId == null) return null;
    return this.parentOptions().find(parent => parent.id == mission.parentMissionId)?.title ?? 'A goal';
  }

  isOverdue(mission: Mission): boolean {
    return mission.status == 'Active' && !!mission.dueDate && new Date(mission.dueDate) < new Date();
  }

  toggleForm() {
    this.showForm.update(v => !v);
  }

  private showNotice(text: string) {
    clearTimeout(this.noticeTimer);
    this.notice.set(text);
    this.noticeTimer = setTimeout(() => this.notice.set(''), 5000);
  }

  complete(m: Mission) {
    if (this.completingId() !== null) return;

    this.completingId.set(m.id);
    this.error.set('');

    this.missionService.complete(m.id).subscribe({
      next: r => {
        this.completingId.set(null);

        // El perfil y cualquier otra pantalla ven el personaje actualizado
        this.charactersService.character.set(r.character);

        if(r.leveledUp) {
          this.levelUp.show(r.newLevel);
        }

        this.showNotice(
          r.leveledUp
            ? `🎉 Mission complete! +${r.xpGained} XP. Level unlocked ${r.newLevel}!`
            : `✅ Mission complete. +${r.xpGained} XP`
        );

        this.refresh();
        this.loadParents();
      },
      error: e => {
        this.completingId.set(null);
        this.error.set(e.error?.message ?? 'Unable to complete the mission.');
      }
    });
  }

  submit() {
    if(this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    
    const v = this.form.getRawValue();

    this.saving.set(true);
    this.error.set('');

    this.missionService.create({
      title: v.title.trim(),
      description: v.description.trim() || null,
      category: v.category,
      difficulty: v.difficulty,
      dueDate: v.dueDate ? `${v.dueDate}T00:00:00Z` : null,
      parentMissionId: v.parentMissionId
    }).subscribe({
      next: () => {
        this.saving.set(false);
        this.showForm.set(false);
        this.form.reset({ category: 'Health', difficulty: 'Medium', parentMissionId: null });
        this.refresh();
        this.loadParents();
      },
      error: e => {
        this.saving.set(false);
        this.error.set(e.error?.message ?? 'Unable to create the mission.');
      }
    });
  }

  remove(mission: Mission) {
    const extra = mission.subMissionsTotal > 0 ? `${mission.subMissionsTotal} steps will be erased as well.` : '';

    if(!window.confirm(`Delete "${mission.title}"? ${extra}`)) return;

    this.missionService.delete(mission.id).subscribe({
      next: () => {
        this.refresh();
        this.loadParents();
      },
      error: () => this.error.set('Unable to delete the mission.')
    });
  }
}
