import { ProjectEnumStatus } from '../enum/enum';

export type ProjectStatus =
  ProjectEnumStatus.ACTIVE | ProjectEnumStatus.ARCHIVED | ProjectEnumStatus.COMPLETED;

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  createdAt: string;
}

export type CreateProjectPayload = Omit<Project, 'id' | 'createdAt'>;
export type UpdateProjectPayload = Partial<CreateProjectPayload>;
