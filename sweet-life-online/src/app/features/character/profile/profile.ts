import { Component, inject } from '@angular/core';
import { CharacterService } from '../../../core/services/character.service';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  character = inject(CharacterService).character;
}
