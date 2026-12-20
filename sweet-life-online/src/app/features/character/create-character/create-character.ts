import { Component, inject, signal } from '@angular/core';
import { CharacterService } from '../../../core/services/character.service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-create-character',
  styleUrl: './create-character.scss',
  templateUrl: './create-character.html',
})
export class CreateCharacter {
  private characterService = inject(CharacterService);
  private router = inject(Router);

  loading = signal(false);
  error = signal<string | null>(null);

  createTest() {
    this.loading.set(true);
    this.error.set(null);

    this.characterService.create({
      name: 'Daniel',
      appearance: {
        body: 'body_01', hair: 'hair_01', outfit: 'outfit_01',
        accessory: 'none', skinColor: '#f1c27d', hairColor: '#3b2f2f'
      }
    }).subscribe({
      next: () => {
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        console.error(err);
        this.error.set(err.status === 409 ? 'A character already exists.' : 'Error: we cannot create the character.');
        this.loading.set(false);
      },
    });
  }
}
