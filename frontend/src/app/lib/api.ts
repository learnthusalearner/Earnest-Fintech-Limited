import { api } from './axios';

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

const mapTask = (t: any): Task => ({
  ...t,
  completed: t.status === 'completed'
});

export async function getTasks(): Promise<Task[]> {
  const response = await api.get<{ tasks: any[] }>('/tasks');
  return (response.data.tasks || []).map(mapTask);
}

export async function createTask(
  task: Omit<Task, "id" | "createdAt" | "updatedAt">
): Promise<Task> {
  const payload = {
    title: task.title,
    description: task.description,
    status: task.completed ? 'completed' : 'pending'
  };
  const response = await api.post<{ task: any }>('/tasks', payload);
  return mapTask(response.data.task);
}

export async function updateTask(id: string, updates: Partial<Task>): Promise<Task> {
  const payload: any = { ...updates };
  if (updates.completed !== undefined) {
    payload.status = updates.completed ? 'completed' : 'pending';
    delete payload.completed;
  }
  const response = await api.patch<{ task: any }>(`/tasks/${id}`, payload);
  return mapTask(response.data.task);
}

export async function deleteTask(id: string): Promise<void> {
  await api.delete(`/tasks/${id}`);
}

export async function toggleTaskCompletion(id: string): Promise<Task> {
  const response = await api.patch<{ task: any }>(`/tasks/${id}/toggle`);
  return mapTask(response.data.task);
}

