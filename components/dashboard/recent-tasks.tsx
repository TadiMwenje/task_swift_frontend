'use client';

import React, { useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Task } from '@/types/task';

interface RecentTasksProps {
  tasks: Task[];
  showFilters?: boolean;
}

import TaskDetailsModal from '@/components/tasks/task-details-modal';

export default function RecentTasks({ tasks, showFilters }: RecentTasksProps) {
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed'>('all');
  const [selected, setSelected] = useState(null as any);
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    if (!tasks) return [];
    return tasks.filter((t) => (filter === 'all' ? true : t.status === filter));
  }, [tasks, filter]);

  return (
    <>
      <Card>
        <CardHeader className="flex items-center justify-between">
          <CardTitle>Recent Tasks</CardTitle>
          {showFilters && (
            <div className="flex items-center gap-2">
              <select value={filter} onChange={(e) => setFilter(e.target.value as any)} className="text-sm p-1 border rounded">
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {list.length === 0 ? (
            <div className="text-sm text-muted-foreground">No recent tasks</div>
          ) : (
            <ul className="space-y-2">
              {list.map((t) => (
                <li key={t.id} className="flex justify-between items-center">
                  <button className="text-left flex-1" onClick={() => { setSelected(t); setOpen(true); }}>
                    <div className="font-medium">{t.title}</div>
                    <div className="text-xs text-muted-foreground">{t.branchName} — Assigned to: {t.assignedToName || 'Unassigned'}</div>
                  </button>
                  <div className="text-sm text-muted-foreground capitalize">{t.status}</div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <TaskDetailsModal
        task={selected}
        open={open}
        onOpenChange={(v) => setOpen(v)}
        onUpdated={() => window.location.reload()}
        onDeleted={() => window.location.reload()}
      />
    </>
  );
}
