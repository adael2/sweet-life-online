import { Component, inject } from '@angular/core';
import { CharacterService } from '../../../core/services/character.service';
import { Avatar } from '../../../shared/avatar/avatar';

@Component({
  imports: [ Avatar ],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  character = inject(CharacterService).character;
}
