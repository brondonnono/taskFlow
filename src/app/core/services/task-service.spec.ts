import { TestBed } from '@angular/core/testing';

import { TaskService } from './task-service';
import { Task } from '../models/task.model';
import { TaskEnumStatus } from '../enum/enum';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a task', () => {
    const task = {
      id: '1',
      projectId: 'p1',
      description: 'Test task',
      status: 'pending',
      priority: 'low',
      createdAt: new Date().toISOString(),
    } as Task;
    service.addTask(task);
    expect(service.tasks()).toContain(task);
  });

  it('should update a task status', () => {
    const task = {
      id: '1',
      projectId: 'p1',
      description: 'Test task',
      status: 'pending',
      priority: 'low',
      createdAt: new Date().toISOString(),
    } as Task;
    service.addTask(task);
    service.updateTask(task.id, TaskEnumStatus.DONE);
    expect(service.tasks()[0].status).toBe(TaskEnumStatus.DONE);
  });

  it('should delete a task', () => {
    const task = {
      id: '1',
      projectId: 'p1',
      description: 'Test task',
      status: 'pending',
      priority: 'low',
      createdAt: new Date().toISOString(),
    } as Task;
    service.addTask(task);
    service.deleteTask(task.id);
    expect(service.tasks()[0]).toBeUndefined();
  });
});
