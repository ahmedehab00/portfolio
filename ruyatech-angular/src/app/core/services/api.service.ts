import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Project } from '../../shared/models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://ruyatech.runasp.net/api/Project';
  private baseUrl = 'https://ruyatech.runasp.net';

  constructor(private http: HttpClient) { }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl).pipe(
      catchError(err => {
        console.warn('API unavailable, falling back to local projects.json', err);
        return this.http.get<Project[]>('/assets/projects.json');
      })
    );
  }

  getProjectById(id: number): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/${id}`);
  }

  createProject(data: FormData): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  updateProject(id: number, data: FormData): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, data);
  }

  deleteProject(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getImageUrl(imagePath: string): string {
    if (!imagePath) return '';
    if (imagePath.startsWith('http')) return imagePath;
    return `${this.baseUrl}/${imagePath}`;
  }
}
