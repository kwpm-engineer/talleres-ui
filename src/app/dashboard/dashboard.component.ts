import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth/services';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <nav class="navbar">
        <div class="navbar-brand">
          <h2>Dashboard</h2>
        </div>
        <button class="logout-btn" (click)="onLogout()">Logout</button>
      </nav>

      <main class="dashboard-content">
        <div class="welcome-card">
          <h1>Welcome to Dashboard</h1>
          <p>You are successfully logged in and authenticated!</p>

          <div class="info-section">
            <h3>Protected Route Information</h3>
            <p>This route is protected by AuthGuard. Only authenticated users can access it.</p>
            <ul>
              <li>If you try to access this page without logging in, you'll be redirected to the login page.</li>
              <li>Your JWT token is automatically attached to all API requests via the AuthInterceptor.</li>
              <li>When you logout, your token is removed from localStorage and you'll be redirected to login.</li>
            </ul>
          </div>

          <div class="features-section">
            <h3>Authentication Features Implemented</h3>
            <ul>
              <li>✓ Login with username and password</li>
              <li>✓ JWT token stored in localStorage</li>
              <li>✓ AuthInterceptor adds token to all requests</li>
              <li>✓ AuthGuard protects routes</li>
              <li>✓ Logout functionality</li>
              <li>✓ Reactive Forms with validation</li>
              <li>✓ Error handling</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-container {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background-color: #f5f5f5;
    }

    .navbar {
      background-color: #667eea;
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .navbar-brand h2 {
      margin: 0;
      font-size: 1.5rem;
    }

    .logout-btn {
      background-color: #dc3545;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
      transition: background-color 0.3s ease;
    }

    .logout-btn:hover {
      background-color: #c82333;
    }

    .dashboard-content {
      flex: 1;
      padding: 2rem;
    }

    .welcome-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .welcome-card h1 {
      color: #333;
      margin-top: 0;
    }

    .info-section,
    .features-section {
      margin-top: 2rem;
      padding: 1rem;
      background-color: #f9f9f9;
      border-left: 4px solid #667eea;
      border-radius: 4px;
    }

    .info-section h3,
    .features-section h3 {
      color: #667eea;
      margin-top: 0;
    }

    ul {
      margin: 1rem 0;
      padding-left: 1.5rem;
    }

    li {
      margin: 0.5rem 0;
      color: #555;
    }
  `],
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    // Verify authentication
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  onLogout(): void {
    this.authService.logout();
  }
}
