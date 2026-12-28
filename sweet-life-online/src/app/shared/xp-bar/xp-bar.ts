import { Component, computed, inject } from '@angular/core';
import { CharacterService } from '../../core/services/character.service';
import { levelProgress } from '../../core/utils/xp';

@Component({
  imports: [],
  selector: 'app-xp-bar',
  styleUrl: './xp-bar.scss',
  templateUrl: './xp-bar.html',
})
export class XpBar {
  character = inject(CharacterService).character;

  percent = computed(() => {
    const character = this.character();
    return character ? levelProgress(character.totalXp, character.level) : 0;
  });



  into = computed(() => {
    const character = this.character();
    return character ? character.totalXp - character.xpForCurrentLevel : 0;
  });

  needed = computed(() => {
    const character = this.character();
    return character ? character.xpForNextLevel - character.xpForCurrentLevel : 0;
  });
}
