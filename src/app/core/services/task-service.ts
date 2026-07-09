import { Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private tasksSignal = signal<Task[]>([]);
  tasks = this.tasksSignal.asReadonly();

  addTask(task: Task) {
    this.tasksSignal.update((current) => [...current, task]);
  }

  updateTask(id: string, status: TaskStatus) {
    this.tasksSignal.update((current) => current.map((t) => (t.id === id ? { ...t, status } : t)));
  }
}
