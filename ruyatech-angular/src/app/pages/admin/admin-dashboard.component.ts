import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, Project } from '../../services/api.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="header-actions">
      <h2>Projects</h2>
      <a routerLink="/admin/projects/new" class="btn btn-primary">+ Add New Project</a>
    </div>

    @if (loading) {
      <div class="loading">Loading projects...</div>
    } @else {
      <div class="table-container">
        <table class="table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Title (EN)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (project of projects; track project.id) {
              <tr>
                <td>
                  <img *ngIf="project.image" [src]="getImage(project.image)" alt="cover" class="thumb">
                  <span *ngIf="!project.image" class="no-img">No Img</span>
                </td>
                <td>{{ project.name }}</td>
                <td>{{ project.titleEn }}</td>
                <td>
                  <div class="action-btns">
                    <!-- Note: Edit functionality will be added later if needed -->
                    <!-- <a [routerLink]="['/admin/projects/edit', project.id]" class="btn-icon btn-edit">Edit</a> -->
                    <button (click)="deleteProject(project.id)" class="btn-icon btn-delete" [disabled]="isDeleting === project.id">
                      {{ isDeleting === project.id ? '...' : 'Delete' }}
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="4" class="text-center">No projects found.</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
  styles: [`
    .header-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }
    .header-actions h2 { margin: 0; }
    .btn {
      padding: 10px 20px;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 500;
      cursor: pointer;
    }
    .btn-primary {
      background: #7c3aed;
      color: white;
      border: none;
    }
    .table-container {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      overflow: hidden;
    }
    .table {
      width: 100%;
      border-collapse: collapse;
    }
    .table th, .table td {
      padding: 16px;
      text-align: left;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    .table th {
      color: #a1a1aa;
      font-weight: 500;
      font-size: 0.9rem;
      background: rgba(0, 0, 0, 0.2);
    }
    .table tbody tr:hover {
      background: rgba(255, 255, 255, 0.02);
    }
    .thumb {
      width: 60px;
      height: 40px;
      object-fit: cover;
      border-radius: 4px;
    }
    .no-img {
      display: inline-block;
      width: 60px;
      height: 40px;
      background: #333;
      color: #888;
      font-size: 0.7rem;
      line-height: 40px;
      text-align: center;
      border-radius: 4px;
    }
    .action-btns {
      display: flex;
      gap: 10px;
    }
    .btn-icon {
      padding: 6px 12px;
      border-radius: 4px;
      border: none;
      cursor: pointer;
      font-size: 0.85rem;
    }
    .btn-edit {
      background: rgba(6, 182, 212, 0.1);
      color: #06b6d4;
      text-decoration: none;
    }
    .btn-delete {
      background: rgba(239, 68, 68, 0.1);
      color: #ef4444;
    }
    .btn-delete:disabled { opacity: 0.5; }
    .text-center { text-align: center !important; color: #888; }
  `]
})
export class AdminDashboardComponent implements OnInit {
  projects: Project[] = [];
  loading = true;
  isDeleting: number | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.loading = true;
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load projects', err);
        this.loading = false;
      }
    });
  }

  getImage(path: string): string {
    return this.apiService.getImageUrl(path);
  }

  deleteProject(id: number): void {
    if (confirm('Are you sure you want to delete this project?')) {
      this.isDeleting = id;
      this.apiService.deleteProject(id).subscribe({
        next: () => {
          this.projects = this.projects.filter(p => p.id !== id);
          this.isDeleting = null;
        },
        error: (err) => {
          console.error('Delete failed', err);
          alert('Failed to delete project. Please check if you are an Admin.');
          this.isDeleting = null;
        }
      });
    }
  }
}
