import { apiClient } from './client';
import { Task } from '@/types/task';

export const tasksApi = {
  getAll: async (params?: { status?: string; branchId?: string }) => {
    const { data } = await apiClient.get<Task[]>('/tasks', { params });
    return data;
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<Task>(`/tasks/${id}`);
    return data;
  },

  create: async (task: Partial<Task>) => {
    const { data } = await apiClient.post<Task>('/tasks', task);
    return data;
  },

  update: async (id: string, updates: Partial<Task>) => {
    const { data } = await apiClient.put<Task>(`/tasks/${id}`, updates);
    return data;
  },

  delete: async (id: string) => {
    await apiClient.delete(`/tasks/${id}`);
  },
};