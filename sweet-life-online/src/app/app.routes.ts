import { Routes } from '@angular/router';
import { hasCharacterGuard } from './core/guards/has-character.guard';
import { noCharacterGuard } from './core/guards/no-character-gard';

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
        canActivate: [noCharacterGuard],
        loadComponent: () => import('./features/character/create-character/create-character').then(m => m.CreateCharacter)
    },
    {
        path: 'missions',
        canActivate: [hasCharacterGuard],
        loadComponent: () => import('./features/missions/missions/missions').then(m => m.Missions)
    },
    {
        path: 'goals',
        canActivate: [hasCharacterGuard],
        loadComponent: () =>
            import('./features/goals/goals/goals').then(m => m.Goals)
    },
    { path: '**', redirectTo: 'profile' }
];
