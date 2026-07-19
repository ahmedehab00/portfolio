import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="header-actions">
      <h2>Add New Project</h2>
      <a routerLink="/admin" class="btn btn-outline">Back to Projects</a>
    </div>

    <div class="form-container">
      @if (errorMsg) {
        <div class="error-msg">{{ errorMsg }}</div>
      }

      <form [formGroup]="projectForm" (ngSubmit)="onSubmit()">
        <div class="form-grid">
          <div class="form-group">
            <label for="name">Project Name (System ID)</label>
            <input type="text" id="name" formControlName="name" placeholder="e.g. magic-villa">
          </div>
          <div class="form-group">
            <label for="link">Project Link (URL)</label>
            <input type="url" id="link" formControlName="link" placeholder="https://github.com/...">
          </div>
          
          <div class="form-group">
            <label for="TitleEn">Title (English)</label>
            <input type="text" id="TitleEn" formControlName="TitleEn" placeholder="e.g. Magic Villa Web API">
          </div>
          <div class="form-group">
            <label for="TitleAr">Title (Arabic)</label>
            <input type="text" id="TitleAr" formControlName="TitleAr" placeholder="e.g. ماجيك فيلا">
          </div>

          <div class="form-group full-width">
            <label for="descriptionEn">Description (English)</label>
            <textarea id="descriptionEn" formControlName="descriptionEn" rows="3"></textarea>
          </div>
          <div class="form-group full-width">
            <label for="descriptionAr">Description (Arabic)</label>
            <textarea id="descriptionAr" formControlName="descriptionAr" rows="3"></textarea>
          </div>

          <div class="form-group full-width">
            <label for="image">Project Image</label>
            <input type="file" id="image" (change)="onFileSelected($event)" accept="image/*" class="file-input">
            <small class="hint">Upload a screenshot of the project.</small>
          </div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="projectForm.invalid || isSaving">
            {{ isSaving ? 'Saving...' : 'Save Project' }}
          </button>
        </div>
      </form>
    </div>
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
      border: none;
    }
    .btn-primary {
      background: #7c3aed;
      color: white;
    }
    .btn-primary:disabled { opacity: 0.7; cursor: not-allowed; }
    .btn-outline {
      background: transparent;
      color: #a1a1aa;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .form-container {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 30px;
    }
    .form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
    .full-width { grid-column: 1 / -1; }
    .form-group { margin-bottom: 5px; }
    label {
      display: block;
      margin-bottom: 8px;
      font-size: 0.85rem;
      color: #a1a1aa;
    }
    input, textarea {
      width: 100%;
      padding: 12px 16px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: white;
      font-family: inherit;
    }
    input:focus, textarea:focus {
      outline: none;
      border-color: #7c3aed;
    }
    .file-input {
      padding: 10px;
      background: rgba(0, 0, 0, 0.1);
    }
    .hint {
      display: block;
      margin-top: 5px;
      color: #71717a;
      font-size: 0.8rem;
    }
    .form-actions {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      text-align: right;
    }
    .error-msg {
      background: rgba(239, 68, 68, 0.1);
      color: #fca5a5;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 20px;
      border: 1px solid rgba(239, 68, 68, 0.2);
    }
  `]
})
export class ProjectFormComponent {
  projectForm: FormGroup;
  selectedFile: File | null = null;
  isSaving = false;
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router
  ) {
    this.projectForm = this.fb.group({
      name: ['', Validators.required],
      TitleEn: ['', Validators.required],
      TitleAr: ['', Validators.required],
      descriptionEn: ['', Validators.required],
      descriptionAr: ['', Validators.required],
      link: ['']
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onSubmit(): void {
    if (this.projectForm.invalid) return;

    this.isSaving = true;
    this.errorMsg = '';

    const formData = new FormData();
    const values = this.projectForm.value;
    
    // Append text fields
    Object.keys(values).forEach(key => {
      formData.append(key, values[key]);
    });

    // Append file if selected
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.apiService.createProject(formData).subscribe({
      next: () => {
        this.router.navigate(['/admin']);
      },
      error: (err) => {
        this.isSaving = false;
        this.errorMsg = err.error?.message || 'Failed to create project. Check if you are authorized.';
        console.error(err);
      }
    });
  }
}
