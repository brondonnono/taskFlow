import { TaskEnumPriority, TaskEnumStatus } from '../enum/enum';

export type TaskStatus = TaskEnumStatus.PENDING | TaskEnumStatus.INPROGRESS | TaskEnumStatus.DONE;
export type TaskPriority = TaskEnumPriority.LOW | TaskEnumPriority.MEDIUM | TaskEnumPriority.HIGH;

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
