// frontend/lib/hooks/use-escalations.ts
import { useState, useEffect } from 'react';
import { api } from '@/lib/api/client';

interface Escalation {
  id: string;
  title: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in-progress' | 'resolved';
  reportedBy: string;
  time: string;
}

export function useEscalations() {
  const [escalations, setEscalations] = useState<Escalation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEscalations() {
      try {
        setIsLoading(true);
        const response = await api.get('/escalations');
        const items = response?.data?.data ?? response?.data ?? [];
        setEscalations(Array.isArray(items) ? items : []);
        setError(null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch escalations');
        console.error('Error fetching escalations:', err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchEscalations();
  }, []);

  return { escalations, isLoading, error };
}