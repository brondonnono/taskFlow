import { Injectable, signal } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private projectsSignal = signal<Project[]>([]);
  projects = this.projectsSignal.asReadonly();

  addProject(project: Project) {
    this.projectsSignal.update((current) => [...current, project]);
  }

  deleteProject(id: string): void {
    this.projectsSignal.update((current) => current.filter((p) => p.id !== id));
  }
}
