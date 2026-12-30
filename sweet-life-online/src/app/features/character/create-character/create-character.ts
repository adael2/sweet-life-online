import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CharacterService } from '../../../core/services/character.service';
import { Router } from '@angular/router';
import { Avatar } from '../../../shared/avatar/avatar';
import {
  ACCESSORY_OPTIONS, BODY_OPTIONS, HAIR_OPTIONS, OUTFIT_OPTIONS, 
  SKIN_COLORS, HAIR_COLORS
} from '../../../core/models/appearance-options.model';

type AppearanceField = 'body' | 'hair' | 'outfit' | 'accessory' | 'skinColor' | 'hairColor';

@Component({
  imports: [ReactiveFormsModule, Avatar],
  selector: 'app-create-character',
  styleUrl: './create-character.scss',
  templateUrl: './create-character.html',
})
export class CreateCharacter {
  private formBuilder = inject(FormBuilder);
  private characterService = inject(CharacterService);
  private router = inject(Router);

  readonly bodies = BODY_OPTIONS;
  readonly hairs = HAIR_OPTIONS;
  readonly outfits = OUTFIT_OPTIONS;
  readonly accessories = ACCESSORY_OPTIONS;
  readonly skinColors = SKIN_COLORS;
  readonly hairColors = HAIR_COLORS;

  loading = signal(false);
  error = signal<string | null>(null);

  form = this.formBuilder.nonNullable.group({
    name: ['', { validators: [Validators.required, Validators.minLength(3), Validators.maxLength(20)] }],
    body: [this.bodies[0].value],
    hair: [this.hairs[0].value],
    outfit: [this.outfits[0].value],
    accessory: [this.accessories[0].value],
    skinColor: [this.skinColors[0]],
    hairColor: [this.hairColors[0]],
  });

  get name() { return this.form.get('name'); }
  get value() { return this.form.getRawValue(); }

  pickOption(field: AppearanceField, value: string) {
    this.form.controls[field]?.setValue(value);
  }

  randomizeAppearance() {
    const random = <T>(List: T[]) => List[Math.floor(Math.random() * List.length)];

    this.form.patchValue({
      body: random(this.bodies).value,
      hair: random(this.hairs).value,
      outfit: random(this.outfits).value,
      accessory: random(this.accessories).value,
      skinColor: random(this.skinColors),
      hairColor: random(this.hairColors)
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    this.characterService.create({
      name: this.value.name!,
      appearance: {
        body: this.value.body!, hair: this.value.hair!, outfit: this.value.outfit!,
        accessory: this.value.accessory!, skinColor: this.value.skinColor!, hairColor: this.value.hairColor!
      }
    }).subscribe({
      next: () => {
        this.router.navigate(['/profile']);
      },
      error: (err) => {
        console.error(err);
        this.error.set(
          err.status === 409 ? 'A character already exists.' :
          err.status === 400 ? 'Invalid character data.' :
           'Error: we cannot create the character.');
        this.loading.set(false);
      },
    });
  }
}
