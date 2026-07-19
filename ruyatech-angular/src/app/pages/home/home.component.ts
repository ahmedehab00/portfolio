import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService, Project } from '../../services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <header class="header">
        <h1>RuyaTech Projects</h1>
        <p>Connected to Backend: <code>https://ruyatech.runasp.net</code></p>
        <a routerLink="/login" class="admin-link">Admin Login</a>
      </header>

      @if (loading) {
        <div class="loading">Loading projects from API...</div>
      } @else {
        <div class="projects-grid">
          @for (project of projects; track project.id) {
            <div class="project-card">
              <div class="project-img-wrapper">
                @if (project.image) {
                  <img [src]="getImage(project.image)" [alt]="project.name" loading="lazy">
                } @else {
                  <div class="placeholder">No Image</div>
                }
              </div>
              <div class="project-info">
                <h3>{{ project.name }}</h3>
                <span class="badge">{{ project.titleEn }}</span>
                <p>{{ project.descriptionEn }}</p>
                @if (project.link) {
                  <a [href]="project.link" target="_blank" class="btn">View Live</a>
                }
              </div>
            </div>
          } @empty {
            <div class="empty">No projects found from the API.</div>
          }
        </div>
      }
    </div>
  `,
  styleUrls: ['../../app.component.css']
})
export class HomeComponent implements OnInit {
  projects: Project[] = [];
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getProjects().subscribe({
      next: (data) => {
        this.projects = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching projects', err);
        this.loading = false;
      }
    });
  }

  getImage(path: string): string {
    return this.apiService.getImageUrl(path);
  }
}
