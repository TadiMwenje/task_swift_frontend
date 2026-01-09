// frontend/lib/hooks/use-branches.ts
import { useState, useEffect } from 'react';
import { api } from '@/lib/api/client';

interface Branch {
  id: string;
  name: string;
  location: string;
  tasks: number;
  performance: number;
}

export function useBranches() {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBranches() {
      try {
        setIsLoading(true);
        const response = await api.get('/branches');
        const items = response?.data?.data ?? response?.data ?? [];
        setBranches(Array.isArray(items) ? items : []);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch branches');
        console.error('Error fetching branches:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchBranches();
  }, []);

  return { branches, isLoading, error };
}
