import { CreateProjectPayload } from './../models/project.model';
import { TestBed } from '@angular/core/testing';
import { ProjectService } from './project-service';

import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { environment } from '../../../environments/environment';
import { Project } from '../models/project.model';
import { ProjectEnumStatus } from '../enum/enum';

describe('ProjectService', () => {
  let service: ProjectService;
  let httpMock: HttpTestingController;
  const apiUrl = `${environment.apiUrl}/projects`;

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

  it('should get projects', () => {
    const projects: Project[] = [
      {
        id: '1',
        name: 'test',
        description: 'testDescription',
        status: ProjectEnumStatus.ACTIVE,
        createdAt: new Date().toISOString(),
      },
    ];

    service.loadProjects();
    expect(service.isLoading()).toBeTruthy();

    const req = httpMock.expectOne(apiUrl);

    expect(req.request.method).toBe('GET');

    req.flush(projects);

    expect(service.projects()).toEqual(projects);
    expect(service.isLoading()).toBeFalsy();
  });

  it('should delete project', () => {
    const project: Project = {
      id: '1',
      name: 'test',
      description: 'testDescription',
      status: ProjectEnumStatus.ACTIVE,
      createdAt: new Date().toISOString(),
    };

    service.addProject({
      name: 'test',
      description: 'testDescription',
      status: ProjectEnumStatus.ACTIVE,
    });
    expect(service.isEditing()).toBeTruthy();

    httpMock.expectOne(apiUrl).flush(project);
    expect(service.projects().length).toBe(1);
    expect(service.isEditing()).toBeFalsy();

    service.deleteProject(project.id);
    expect(service.isDeleting()).toBeTruthy();

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});

    expect(service.projects().length).toBe(0);
    expect(service.isDeleting()).toBeFalsy();
  });

  it('should create project', () => {
    const project: Project = {
      id: '1',
      name: 'test',
      description: 'testDescription',
      status: ProjectEnumStatus.ACTIVE,
      createdAt: new Date().toISOString(),
    };

    const projectPayload: CreateProjectPayload = {
      name: 'test',
      description: 'testDescription',
      status: ProjectEnumStatus.ACTIVE,
    };

    service.addProject(projectPayload);
    expect(service.isEditing()).toBeTruthy();

    const req = httpMock.expectOne(apiUrl);

    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(projectPayload);
    req.flush(project);

    expect(service.projects()).toEqual([project]);
    expect(service.isEditing()).toBeFalsy();
  });

  it('should update project', () => {
    const project: Project = {
      id: '1',
      name: 'test',
      description: 'testDescription',
      status: ProjectEnumStatus.ACTIVE,
      createdAt: new Date().toISOString(),
    };

    service.addProject({
      name: project.name,
      description: project.description,
      status: project.status,
    });

    httpMock.expectOne(apiUrl).flush(project);

    const updatedProject = {
      ...project,
      status: ProjectEnumStatus.COMPLETED,
    };

    service.updateProject(project.id, updatedProject);
    expect(service.isEditing()).toBeTruthy();

    const req = httpMock.expectOne(`${apiUrl}/1`);

    expect(req.request.method).toBe('PATCH');

    req.flush(updatedProject);

    expect(service.projects()[0].status).toBe(ProjectEnumStatus.COMPLETED);

    expect(service.isEditing()).toBeFalsy();
  });
});
