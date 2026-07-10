import { TestBed } from '@angular/core/testing';
import { ProjectService } from './project-service';

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('ProjectService', () => {
  let service: ProjectService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProjectService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get tasks', () => {
    const fakeTasks = [
      {
        id: '1',
        projectId: 'p1',
        description: 'Task 1',
        status: 'pending',
        priority: 'low',
        createdAt: new Date().toISOString(),
      },
    ];

    service.loadProjects();

    const req = httpMock.expectOne('/api/tasks');

    expect(req.request.method).toBe('GET');

    req.flush(fakeTasks);
  });
});
