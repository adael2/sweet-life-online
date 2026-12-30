import { Component, computed, inject } from '@angular/core';
import { CharacterService } from '../../../core/services/character.service';
import { Avatar } from '../../../shared/avatar/avatar';
import { levelProgress, xpForLevel } from '../../../core/utils/xp';
import { STAT_LABELS } from '../../../core/models/labels';

@Component({
  imports: [ Avatar ],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  character = inject(CharacterService).character;
  
  xpPercent = computed(() => {
    const character = this.character();
    if (!character) return 0;
    return levelProgress(character.totalXp, character.level);
  });

  
  xpIntoLevel = computed(() => {
    const character = this.character();
    if (!character) return 0;
    return character.totalXp - xpForLevel(character.level);
  });

  xpForNextLevel = computed(() => {
    const character = this.character();
    if (!character) return 0;
    return xpForLevel(character.level + 1) - xpForLevel(character.level);
  });

  stats = computed(() => 
    (this.character()?.stats ?? []).map(s => ({
      label: STAT_LABELS[s.type],
      level: s.value,
      xp: s.xp,
      percent: levelProgress(s.xp, s.value),
      next: xpForLevel(s.value + 1),
    }))
  );
}
