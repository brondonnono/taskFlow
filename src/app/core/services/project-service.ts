import { inject, Injectable, signal } from '@angular/core';
import { Project } from '../models/project.model';
import { HttpClient } from '@angular/common/http';
import { catchError, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private projectsSignal = signal<Project[]>([]);
  projects = this.projectsSignal.asReadonly();

  private _isLoading = signal(false);
  isLoading = this._isLoading.asReadonly();

  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/projects`;

  loadProjects() {
    this._isLoading.set(true);
    this.http
      .get<Project[]>(this.apiUrl)
      .pipe(
        tap((_projects) => {
          this.projectsSignal.set(_projects);
          this._isLoading.set(false);
        }),
        catchError((err) => {
          this._isLoading.set(false);
          return of([]);
        }),
      )
      .subscribe();
  }

  addProject(project: Project) {
    this.projectsSignal.update((current) => [...current, project]);
  }

  deleteProject(id: string): void {
    this.projectsSignal.update((current) => current.filter((p) => p.id !== id));
  }
}
