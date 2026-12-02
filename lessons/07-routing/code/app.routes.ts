import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'users/1' },
  {
    path: 'users/:id',
    loadComponent: () => import('./user-detail').then(m => m.UserDetail),
    title: 'User detail',
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadComponent: () => import('./user-detail').then(m => m.UserDetail),
  },
  { path: '**', redirectTo: '' },
];

// app.config.ts:
//   provideRouter(routes, withComponentInputBinding())
