import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { CharacterService } from '../services/character.service';

export const hasCharacterGuard: CanActivateFn = () => {
  const characters = inject(CharacterService);
  const router = inject(Router);

  return characters.loadMine().pipe(
    map(c => (c ? true : router.createUrlTree(['/create-character'])))
  );
};