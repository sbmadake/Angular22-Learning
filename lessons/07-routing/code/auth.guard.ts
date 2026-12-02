import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const loggedIn = false; // replace with a real auth service
  return loggedIn ? true : router.createUrlTree(['/']);
};
