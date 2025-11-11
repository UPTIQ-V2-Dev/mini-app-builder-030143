export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  completed?: boolean;
}

export enum TaskStatus {
  ALL = 'all',
  PENDING = 'pending',
  COMPLETED = 'completed'
}

export interface TaskFilters {
  status: TaskStatus;
  search?: string;
}

export interface TasksResponse {
  tasks: Task[];
  total: number;
}

export interface TaskResponse {
  task: Task;
}