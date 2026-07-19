import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ApiService, Project } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="admin-layout">
      <aside class="sidebar">
        <div class="sidebar-header">
          <h2>RuyaTech Admin</h2>
        </div>
        <nav class="sidebar-nav">
          <a routerLink="/admin" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Dashboard</a>
          <a routerLink="/admin/projects/new" routerLinkActive="active">Add Project</a>
          <a href="/" target="_blank">View Portfolio</a>
        </nav>
        <div class="sidebar-footer">
          <button class="btn-logout" (click)="logout()">Logout</button>
        </div>
      </aside>
      
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .admin-layout {
      display: flex;
      min-height: 100vh;
      background: #0a0a0f;
    }
    .sidebar {
      width: 260px;
      background: #12121a;
      border-right: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      flex-direction: column;
    }
    .sidebar-header {
      padding: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    .sidebar-header h2 {
      margin: 0;
      font-size: 1.25rem;
      background: linear-gradient(135deg, #7c3aed, #06b6d4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .sidebar-nav {
      flex: 1;
      padding: 20px 0;
      display: flex;
      flex-direction: column;
    }
    .sidebar-nav a {
      padding: 12px 24px;
      color: #a1a1aa;
      text-decoration: none;
      transition: all 0.2s;
    }
    .sidebar-nav a:hover {
      background: rgba(255, 255, 255, 0.03);
      color: #fff;
    }
    .sidebar-nav a.active {
      background: rgba(124, 58, 237, 0.1);
      color: #a855f7;
      border-right: 3px solid #7c3aed;
    }
    .sidebar-footer {
      padding: 20px 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }
    .btn-logout {
      width: 100%;
      padding: 10px;
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.2);
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-logout:hover {
      background: rgba(239, 68, 68, 0.2);
    }
    .main-content {
      flex: 1;
      padding: 40px;
      overflow-y: auto;
    }
  `]
})
export class AdminComponent {
  constructor(private authService: AuthService, private router: Router) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
