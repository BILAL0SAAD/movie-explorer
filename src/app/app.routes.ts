import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/search', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then((c) => c.LoginComponent),
    canActivate: [guestGuard],
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register').then((c) => c.RegisterComponent),
    canActivate: [guestGuard],
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./pages/search/search').then((c) => c.SearchComponent),
    canActivate: [authGuard],
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./pages/favorites/favorites').then((c) => c.FavoritesComponent),
    canActivate: [authGuard],
  },
  {
    path: 'movie/:id',
    loadComponent: () =>
      import('./pages/movie-detail/movie-detail').then(
        (c) => c.MovieDetailComponent
      ),
    canActivate: [authGuard],
  },
  { path: '**', redirectTo: '/search' },
];
