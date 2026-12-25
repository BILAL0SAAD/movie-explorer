import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Wait for Firebase to finish checking authentication
  await authService.waitForAuthInit();

  if (authService.isAuthenticated()) {
    console.log('Auth guard: User is authenticated, allowing access');
    return true;
  } else {
    console.log('Auth guard: User not authenticated, redirecting to login');
    router.navigate(['/login']);
    return false;
  }
};

export const guestGuard = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Wait for Firebase to finish checking authentication
  await authService.waitForAuthInit();

  if (!authService.isAuthenticated()) {
    console.log(
      'Guest guard: User not authenticated, allowing access to auth pages'
    );
    return true;
  } else {
    console.log('Guest guard: User is authenticated, redirecting to search');
    router.navigate(['/search']);
    return false;
  }
};
