// frontend/lib/hooks/use-tasks.ts
import { useState, useEffect } from 'react';
import { api } from '@/lib/api/client';

import { Task } from '@/types/task';

interface TaskStats {
  total: number;
  completed: number;
  pending: number;
  inProgress: number;
  overdue: number;
  recent: Task[];
}

export function useTasks(branchId: string = 'all') {
  const [data, setData] = useState<TaskStats>({
    total: 0,
    completed: 0,
    pending: 0,
    inProgress: 0,
    overdue: 0,
    recent: [],
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function fetchTasks() {
    try {
      setIsLoading(true);
      const [statsRes, tasksRes] = await Promise.all([
        api.get(`/tasks/stats${branchId !== 'all' ? `?branch=${branchId}` : ''}`),
        api.get(`/tasks${branchId !== 'all' ? `?branch=${branchId}` : ''}`),
      ]);

      const statsObj = statsRes?.data?.data ?? statsRes?.data ?? {};
      const tasksArr = tasksRes?.data?.data ?? tasksRes?.data ?? [];

      setData({
        total: statsObj.total ?? 0,
        completed: statsObj.completed ?? 0,
        pending: statsObj.pending ?? 0,
        inProgress: statsObj.inProgress ?? statsObj.in_progress ?? 0,
        overdue: statsObj.overdue ?? 0,
        recent: Array.isArray(tasksArr) ? tasksArr.slice(0, 5) : [],
      });
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, [branchId]);

  const refresh = async () => {
    await fetchTasks();
  };

  return { data, isLoading, error, refresh };
}
