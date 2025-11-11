import { api } from '@/lib/api';
import type { Task, CreateTaskInput, UpdateTaskInput, TasksResponse, TaskResponse } from '@/types/task';
import { mockTasks } from '@/data/mockData';

export const taskService = {
  getAllTasks: async (): Promise<Task[]> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      return mockTasks;
    }
    
    const response = await api.get<TasksResponse>('/api/tasks');
    return response.data.tasks;
  },

  getTaskById: async (id: string): Promise<Task> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      const task = mockTasks.find(t => t.id === id);
      if (!task) {
        throw new Error('Task not found');
      }
      return task;
    }
    
    const response = await api.get<TaskResponse>(`/api/tasks/${id}`);
    return response.data.task;
  },

  createTask: async (input: CreateTaskInput): Promise<Task> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      const newTask: Task = {
        id: Date.now().toString(),
        title: input.title,
        description: input.description || '',
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      mockTasks.unshift(newTask);
      return newTask;
    }
    
    const response = await api.post<TaskResponse>('/api/tasks', input);
    return response.data.task;
  },

  updateTask: async (id: string, input: UpdateTaskInput): Promise<Task> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      const taskIndex = mockTasks.findIndex(t => t.id === id);
      if (taskIndex === -1) {
        throw new Error('Task not found');
      }
      
      const updatedTask = {
        ...mockTasks[taskIndex],
        ...input,
        updatedAt: new Date().toISOString()
      };
      mockTasks[taskIndex] = updatedTask;
      return updatedTask;
    }
    
    const response = await api.put<TaskResponse>(`/api/tasks/${id}`, input);
    return response.data.task;
  },

  deleteTask: async (id: string): Promise<void> => {
    if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
      const taskIndex = mockTasks.findIndex(t => t.id === id);
      if (taskIndex === -1) {
        throw new Error('Task not found');
      }
      mockTasks.splice(taskIndex, 1);
      return;
    }
    
    await api.delete(`/api/tasks/${id}`);
  }
};