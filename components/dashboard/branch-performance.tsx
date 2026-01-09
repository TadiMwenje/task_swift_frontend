'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { api } from '@/lib/api/client';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function BranchPerformance({ onSelectBranch } : { onSelectBranch?: (branch: string) => void }) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPerformance() {
      try {
        setLoading(true);
        // Try backend analytics endpoint first
        const resp = await api.get('/analytics/branches/performance');
        // Expect shape: [{ branch: 'Masasa', tasks: 12 }, ...]
        if (resp?.data) {
          setData(resp.data);
        }
      } catch (err: any) {
        console.warn('Branch performance endpoint failed, falling back to local aggregation.', err?.message || err);
        // fallback: fetch tasks and aggregate counts per branch
        try {
          const tasksResp = await api.get('/tasks');
          const tasks = tasksResp?.data?.data || tasksResp?.data || [];
          const map: Record<string, number> = {};
          tasks.forEach((t: any) => {
            const b = t.branchName || t.branchName || 'Unassigned';
            map[b] = (map[b] || 0) + 1;
          });
          const fallback = Object.keys(map).map((k) => ({ branch: k, tasks: map[k] }));
          setData(fallback);
          setError('Analytics endpoint unavailable; showing aggregated task counts.');
        } catch (err2: any) {
          console.warn('Fallback aggregation failed:', err2?.message || err2);
          setError('Analytics and fallback aggregation both failed.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchPerformance();
  }, []);

  // Render either chart from data or a helpful message
  if (loading) return <Card><CardHeader><CardTitle>Branch Performance</CardTitle></CardHeader><CardContent>Loading...</CardContent></Card>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Branch Performance</CardTitle>
      </CardHeader>
      <CardContent>
        {error && <div className="text-sm text-muted-foreground mb-2">{error}</div>}
        {data && Array.isArray(data) && data.length > 0 ? (
          <Bar
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              onClick: (evt, elements) => {
                if (elements && elements.length > 0) {
                  const idx = (elements as any)[0].index;
                  const branch = data[idx].branch;
                  onSelectBranch?.(branch);
                }
              },
            }}
            data={{
              labels: data.map((d: any) => d.branch),
              datasets: [
                { label: 'Tasks', data: data.map((d: any) => d.tasks), backgroundColor: 'rgba(59,130,246,0.7)' },
              ],
            }}
          />
        ) : (
          <div className="text-sm text-muted-foreground">No analytics data available.</div>
        )}
      </CardContent>
    </Card>
  );
}
