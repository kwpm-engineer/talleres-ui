import { inject } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

/**
 * Guard funcional moderno para Angular 18+
 * Usa inject() y devuelve boolean | UrlTree
 */
export const authGuardFn: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Validación unificada: autenticación + token válido
  const isAuthenticated = authService.isAuthenticated();
  const isTokenValid = authService.isTokenValid();

  if (isAuthenticated && isTokenValid) {
    return true;
  }

  // Guardar la URL intentada para redirigir después del login
  sessionStorage.setItem('redirectUrl', state.url);

  // Devolver UrlTree en lugar de navegar manualmente
  return router.parseUrl('/login');
};
