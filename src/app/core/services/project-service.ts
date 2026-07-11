import { inject, Injectable, signal } from '@angular/core';
import { CreateProjectPayload, Project } from '../models/project.model';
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

  addProject(payload: CreateProjectPayload) {
    return this.http
      .post<Project>(this.apiUrl, payload)
      .pipe(tap((newProject) => this.projectsSignal.update((current) => [...current, newProject])))
      .subscribe();
  }

  updateProject(id: string, payload: Partial<Project>) {
    return this.http
      .patch<Project>(`${this.apiUrl}/${id}`, payload)
      .pipe(
        tap((updated) =>
          this.projectsSignal.update((current) => current.map((p) => (p.id === id ? updated : p))),
        ),
      )
      .subscribe();
  }

  deleteProject(id: string) {
    return this.http
      .delete(`${this.apiUrl}/${id}`)
      .pipe(tap(() => this.projectsSignal.update((current) => current.filter((t) => t.id !== id))))
      .subscribe();
  }
}
