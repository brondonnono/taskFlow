export type ProjectStatus = 'active' | 'archived' | 'completed';

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  createdAt: string;
}

export type CreateProjectPayload = Omit<Project, 'id' | 'createdAt'>;
export type UpdateProjectPayload = Partial<CreateProjectPayload>;
