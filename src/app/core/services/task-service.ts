import { computed, Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSignal = signal<Task[]>([]);
  private selectedProjectId = signal<string | null>(null);
  tasks = this.tasksSignal.asReadonly();

  addTask(task: Task) {
    this.tasksSignal.update((current) => [...current, task]);
  }

  updateTask(id: string, status: TaskStatus) {
    this.tasksSignal.update((current) => current.map((t) => (t.id === id ? { ...t, status } : t)));
  }

  tasksByProject = computed(() => {
    const projectId = this.selectedProjectId();
    if (!projectId) return [];
    return this.tasks().filter((task) => task.projectId === projectId);
  });

  selectProject(projectId: string) {
    this.selectedProjectId.set(projectId);
  }
  deleteTask(id: string): void {
    this.tasksSignal.update((current) => current.filter((t) => t.projectId !== id));
  }
}
