import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'schedule',
    loadComponent: () =>
      import('./features/schedule/schedule').then((m) => m.Schedule),
  },
  {
    path: 'training',
    loadComponent: () =>
      import('./features/training/training').then((m) => m.Training),
  },
  {
    path: 'races',
    loadComponent: () => import('./features/races/races').then((m) => m.Races),
  },
  {
    path: 'photos',
    loadComponent: () =>
      import('./features/photos/photos').then((m) => m.Photos),
  },
  {
    path: 'flyer',
    loadComponent: () => import('./features/flyer/flyer').then((m) => m.Flyer),
  },
  {
    path: 'hustle',
    loadComponent: () =>
      import('./features/holiday-hustle/holiday-hustle').then(
        (m) => m.HolidayHustle,
      ),
  },
  { path: '**', redirectTo: 'home' },
];
