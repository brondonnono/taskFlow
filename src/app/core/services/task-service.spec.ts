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

  afterEach(() => httpMock.verify());

  // --- Helper pour ajouter une tâche via le flux HTTP réel ---
  function addAndFlushTask(overrides: Partial<Task>): Task {
    const task: Task = {
      id: overrides.id ?? '1',
      title: overrides.title ?? 'task',
      projectId: overrides.projectId ?? 'p1',
      description: overrides.description ?? 'Test task',
      status: overrides.status ?? TaskEnumStatus.PENDING,
      priority: overrides.priority ?? TaskEnumPriority.LOW,
      createdAt: overrides.createdAt ?? new Date().toISOString(),
    };

    service.addTask({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      projectId: task.projectId,
    });

    httpMock.expectOne(apiUrl).flush(task);
    return task;
  }

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get tasks', () => {
    const task = addAndFlushTask({ id: '01', projectId: 'p1' });
    const tasks: Task[] = [task];

    service.loadTasks();

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');

    req.flush(tasks);

    expect(service.tasks()).toEqual(tasks);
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
    const task: Task = addAndFlushTask({});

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
    expect(service.isEditing()).toBeFalsy();
  });

  it('should delete a task', () => {
    const task: Task = addAndFlushTask({});

    expect(service.tasks().length).toBe(1);

    service.deleteTask(task.id);
    expect(service.isDeleting()).toBeTruthy();

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});

    expect(service.tasks().length).toBe(0);
    expect(service.isDeleting()).toBeFalsy();
  });

  describe('tasksByProject', () => {
    it('should return an empty array when no project is selected', () => {
      expect(service.tasksByProject()).toEqual([]);
    });

    it('should return only tasks matching the selected project', () => {
      const task1 = addAndFlushTask({ id: '1', projectId: 'p1' });
      const task2 = addAndFlushTask({ id: '2', projectId: 'p2' });

      service.selectProject('p1');

      const result = service.tasksByProject();
      expect(result).toEqual([task1]);
      expect(result).not.toContain(task2);
    });

    it('should return an empty array if the project has no tasks', () => {
      addAndFlushTask({ id: '1', projectId: 'p1' });

      service.selectProject('unknown-project');

      expect(service.tasksByProject()).toEqual([]);
    });
  });

  describe('seFilter / filteredTasks', () => {
    beforeEach(() => {
      addAndFlushTask({ id: '1', projectId: 'p1', status: TaskEnumStatus.PENDING });
      addAndFlushTask({ id: '2', projectId: 'p1', status: TaskEnumStatus.INPROGRESS });
      addAndFlushTask({ id: '3', projectId: 'p2', status: TaskEnumStatus.PENDING });
    });

    it('should return all tasks of the project when filter is "all"', () => {
      service.selectProject('p1');
      service.setFilter('all');

      expect(service.filteredTasks().length).toBe(2);
    });

    it('should return only tasks matching the selected status', () => {
      service.selectProject('p2');
      service.setFilter(TaskEnumStatus.PENDING);

      const result = service.filteredTasks();
      expect(result.length).toBe(1);
      expect(result[0].id).toBe('3');
    });

    it('should return an empty array if no task matches the filter', () => {
      service.selectProject('p2');
      service.setFilter(TaskEnumStatus.DONE);

      expect(service.filteredTasks()).toEqual([]);
    });

    it('should react when switching project after filtering', () => {
      service.selectProject('p1');
      service.setFilter(TaskEnumStatus.PENDING);
      expect(service.filteredTasks().length).toBe(1);

      service.selectProject('p2');

      expect(service.filteredTasks().length).toBe(1);
      expect(service.filteredTasks()[0].id).toBe('3');
    });
  });
});
