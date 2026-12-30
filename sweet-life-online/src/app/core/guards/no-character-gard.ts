import { CanActivateFn, Router } from "@angular/router";
import { CharacterService } from "../services/character.service";
import { inject } from "@angular/core";
import { map } from "rxjs/internal/operators/map";

export const noCharacterGuard: CanActivateFn = () => {
  const characters = inject(CharacterService);
  const router = inject(Router);

  return characters.loadMine().pipe(
    map(c => (c ? router.createUrlTree(['/profile']) : true))
  );
}