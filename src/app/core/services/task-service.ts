import { computed, inject, Injectable, signal } from '@angular/core';
import { CreateTaskPayload, Task, TaskStatus } from '../models/task.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { catchError, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSignal = signal<Task[]>([]);
  private filterSignal = signal<TaskStatus | 'all'>('all');
  private selectedProjectId = signal<string | null>(null);
  tasks = this.tasksSignal.asReadonly();

  private _isLoading = signal(false);
  private _isEditing = signal(false);
  private _isDeleting = signal(false);

  isLoading = this._isLoading.asReadonly();
  isEditing = this._isEditing.asReadonly();
  isDeleting = this._isDeleting.asReadonly();

  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tasks`;

  loadTasks() {
    this._isLoading.set(true);
    this.http
      .get<Task[]>(this.apiUrl)
      .pipe(
        tap((_tasks) => {
          this.tasksSignal.set(_tasks);
          this._isLoading.set(false);
        }),
        catchError((err) => {
          this._isLoading.set(false);
          return of([]);
        }),
      )
      .subscribe();
  }

  addTask(task: CreateTaskPayload) {
    this._isEditing.set(true);
    this.http
      .post<Task>(this.apiUrl, task)
      .pipe(
        tap((newTask) => {
          this.tasksSignal.update((current) => [...current, newTask]);
          this._isEditing.set(false);
        }),
        catchError((err) => {
          this._isEditing.set(false);
          return of({});
        }),
      )
      .subscribe();
  }

  updateTask(id: string, task: Partial<Task>) {
    this._isEditing.set(true);
    this.http
      .put<Task>(`${this.apiUrl}/${id}`, task)
      .pipe(
        tap((updatedTask) => {
          this.tasksSignal.update((current) =>
            current.map((t) => (t.id === id ? { ...t, ...updatedTask } : t)),
          );
          this._isEditing.set(false);
        }),
        catchError((err) => {
          this._isEditing.set(false);
          return of({});
        }),
      )
      .subscribe();
  }

  tasksByProject = computed(() => {
    const projectId = this.selectedProjectId();
    if (!projectId) return [];
    return this.tasks().filter((task) => task.projectId === projectId);
  });

  filteredTasks = computed(() => {
    const filter = this.filterSignal();
    const tasks = this.tasksByProject();
    return filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);
  });

  setFilter(filter: TaskStatus | 'all') {
    this.filterSignal.set(filter);
  }

  selectProject(projectId: string) {
    this.selectedProjectId.set(projectId);
  }

  deleteTask(id: string): void {
    this._isDeleting.set(true);
    this.http
      .delete(`${this.apiUrl}/${id}`)
      .pipe(
        tap(() => {
          this.tasksSignal.update((current) => current.filter((t) => t.id !== id));
          this._isDeleting.set(false);
        }),
        catchError((err) => {
          this._isDeleting.set(false);
          return of();
        }),
      )
      .subscribe();
  }
}
