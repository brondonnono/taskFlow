export type TaskStatus = 'pending' | 'in-progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  projectId: string;
  assigneeId?: string;
  createdAt: string;
  dueDate?: string;
}

export type CreateTaskPayload = Omit<Task, 'id' | 'createdAt'>;
export type UpdateTaskPayload = Partial<CreateTaskPayload>;
