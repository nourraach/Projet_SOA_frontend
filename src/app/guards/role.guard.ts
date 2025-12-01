import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated) {
    router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
  }

  const requiredRole = route.data['role'] as 'USER' | 'ADMIN';
  
  if (authService.hasRole(requiredRole)) {
    return true;
  }

  // Rediriger selon le rôle
  if (authService.isAdmin()) {
    router.navigate(['/admin/users']);
  } else {
    router.navigate(['/home']);
  }
  
  return false;
};
