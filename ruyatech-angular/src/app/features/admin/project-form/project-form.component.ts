import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './project-form.component.html',
  styleUrls: ['./project-form.component.css']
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
