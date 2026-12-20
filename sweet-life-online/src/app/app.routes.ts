import { Routes } from '@angular/router';
import { hasCharacterGuard } from './core/guards/has-character.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full'
    },
    {
        path: 'profile',
        loadComponent: () => import('./features/character/profile/profile').then(m => m.Profile),
        canActivate: [hasCharacterGuard]
    },
    {
        path: 'create-character',
        loadComponent: () => import('./features/character/create-character/create-character').then(m => m.CreateCharacter)
    },
    { path: '**', redirectTo: 'profile' }
];
