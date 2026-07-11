import { TestBed } from '@angular/core/testing';

import { TaskService } from './task-service';
import { CreateTaskPayload, Task } from '../models/task.model';
import { TaskEnumPriority, TaskEnumStatus } from '../enum/enum';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiUrl}/tasks`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a task', () => {
    const task: Task = {
      id: '1',
      title: 'task',
      projectId: 'p1',
      description: 'Test task',
      status: TaskEnumStatus.PENDING,
      priority: TaskEnumPriority.LOW,
      createdAt: new Date().toISOString(),
    };

    const taskPayload: CreateTaskPayload = {
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      projectId: task.projectId,
    };

    service.addTask(taskPayload);
    expect(service.isEditing()).toBeTruthy();

    const req = httpMock.expectOne(apiUrl);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(taskPayload);
    req.flush(task);

    expect(service.tasks()).toEqual([task]);
    expect(service.isEditing()).toBeFalsy();
  });

  it('should update a task', () => {
    const task: Task = {
      id: '1',
      title: 'task',
      projectId: 'p1',
      description: 'Test task',
      status: TaskEnumStatus.PENDING,
      priority: TaskEnumPriority.LOW,
      createdAt: new Date().toISOString(),
    };
    service.addTask({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      projectId: task.projectId,
    });

    httpMock.expectOne(apiUrl).flush(task);

    const updatedTask = {
      ...task,
      status: TaskEnumStatus.INPROGRESS,
    };

    service.updateTask(task.id, updatedTask);
    expect(service.isEditing()).toBeTruthy();

    const req = httpMock.expectOne(`${apiUrl}/1`);

    expect(req.request.method).toBe('PUT');

    req.flush(updatedTask);

    expect(service.tasks()).toContainEqual(updatedTask);
  });
});
