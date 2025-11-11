import type { Task, TaskStatus, TaskFilters } from '@/types/task';

export const filterTasks = (tasks: Task[], filters: TaskFilters): Task[] => {
  let filteredTasks = tasks;

  // Filter by status
  if (filters.status === TaskStatus.COMPLETED) {
    filteredTasks = filteredTasks.filter(task => task.completed);
  } else if (filters.status === TaskStatus.PENDING) {
    filteredTasks = filteredTasks.filter(task => !task.completed);
  }

  // Filter by search term
  if (filters.search && filters.search.trim()) {
    const searchTerm = filters.search.toLowerCase().trim();
    filteredTasks = filteredTasks.filter(task => 
      task.title.toLowerCase().includes(searchTerm) ||
      (task.description && task.description.toLowerCase().includes(searchTerm))
    );
  }

  return filteredTasks;
};

export const sortTasks = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    // Sort by completed status first (pending tasks first)
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1;
    }
    // Then sort by creation date (newest first)
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
};

export const getTaskStats = (tasks: Task[]): { total: number; completed: number; pending: number } => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const pending = total - completed;
  
  return { total, completed, pending };
};