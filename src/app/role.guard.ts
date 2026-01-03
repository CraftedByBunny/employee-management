import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const role = localStorage.getItem('role');

  if (role && route.data['roles']?.includes(role)) {
    return true;
  } else {
    router.navigate(['/dashboard']);
    return false;
  }
};
