import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { ApiService } from '../../core/services/api.service';
import { Project } from '../../shared/models/project.model';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css']
})
export class ProjectDetailComponent implements OnInit {
  project: Project | null = null;
  loading = true;
  error = '';
  showFullDescription = false;

  constructor(
    private route: ActivatedRoute,
    public apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.error = 'Project not found.';
      this.loading = false;
      return;
    }

    this.apiService.getProjectById(id).subscribe({
      next: (project) => {
        this.project = project;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading project', err);
        this.error = 'Project not found or unable to load project details.';
        this.loading = false;
      }
    });
  }

  toggleDescription(): void {
    this.showFullDescription = !this.showFullDescription;
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
