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
        canActivate: [hasCharacterGuard],
        loadComponent: () => import('./features/character/profile/profile').then(m => m.Profile)
    },
    {
        path: 'create-character',
        loadComponent: () => import('./features/character/create-character/create-character').then(m => m.CreateCharacter)
    },
    { path: '**', redirectTo: 'profile' }
];
