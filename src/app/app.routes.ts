import { Routes } from '@angular/router';
import { LoginComponent } from './auth/components/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AppComponent } from './app.component';
import { authGuardFn } from './auth/guards/auth.guard';

/**
 * Application Routes Configuration
 *
 * Routes in this application:
 * - '/' - Root path, redirects to dashboard or login based on auth state
 * - '/login' - Public login page
 * - '/dashboard' - Protected route (requires authentication)
 *
 * Protected routes use authGuardFn to verify authentication before allowing access.
 * If not authenticated, users are redirected to /login.
 */
export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuardFn], // Protect this route with authGuardFn
  },
  {
    path: '**',
    redirectTo: '/login',
  },
];

