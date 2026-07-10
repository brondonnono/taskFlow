import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  {
    path: 'projects',
    loadComponent: () =>
      import('./features/projects/project-list-component/project-list-component').then(
        (m) => m.ProjectListComponent,
      ),
  },
  {
    path: 'projects/:id',
    loadComponent: () =>
      import('./features/projects/project-detail-component/project-detail-component').then(
        (m) => m.ProjectDetailComponent,
      ),
  },
  {
    path: 'projects/:id/tasks/new',
    loadComponent: () =>
      import('./features/tasks/task-form-component/task-form-component').then(
        (m) => m.TaskFormComponent,
      ),
  },
  {
    path: 'tasks/:id',
    loadComponent: () =>
      import('./features/tasks/task-detail-component/task-detail-component').then(
        (m) => m.TaskDetailComponent,
      ),
  },
];
