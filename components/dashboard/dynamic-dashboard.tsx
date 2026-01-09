'use client';

import React, { useState } from 'react';
import { useUser } from '@/lib/hooks/use-user';
import { useTasks } from '@/lib/hooks/use-tasks';
import { usePermissions } from '@/lib/hooks/use-permissions';
import { DASHBOARD_CONFIG } from './role-config';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus } from 'lucide-react';
import CreateTaskModal from '@/components/tasks/create-task-modal';
import TaskMetrics from './task-metrics';
import BranchPerformance from '@/components/dashboard/branch-performance';
import RecentTasks from '@/components/dashboard/recent-tasks';
import EscalationsPanel from '@/components/dashboard/escalations-panel';
import QuickActions from '@/components/dashboard/quick-actions';

export default function DynamicDashboard() {
  const { user } = useUser();
  const { data, isLoading, refresh } = useTasks();
  const { can } = usePermissions();

  const [selectedBranch, setSelectedBranch] = useState<string | null>(null);

  if (!user) {
    return <div>Loading...</div>;
  }

  const config = DASHBOARD_CONFIG[user.role as string] || DASHBOARD_CONFIG['staff'];

  const tasksList = Array.isArray(data) ? data : data?.recent || [];
  const filteredTasks = selectedBranch ? tasksList.filter((t: any) => t.branchName === selectedBranch) : tasksList;

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{config.title}</h1>
          <p className="text-muted-foreground">{config.description}</p>
        </div>
        {can('tasks', 'create') && (
          <CreateTaskModal onCreated={() => refresh()} />
        )}
      </div>

      {/* Metrics */}
      <TaskMetrics tasks={tasksList} />

      {/* Main Content */}
      <Tabs defaultValue={config.tabs[0]} className="space-y-4">
        <TabsList>
          {config.tabs.map((tab: string) => (
            <TabsTrigger key={tab} value={tab} className="capitalize">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {config.widgets.includes('branches') && can('branches', 'view_all') && (
            <BranchPerformance onSelectBranch={(b) => setSelectedBranch((prev) => (prev === b ? null : b))} />
          )}

          {selectedBranch && (
            <div className="flex items-center gap-2">
              <div className="px-2 py-1 bg-accent/10 text-accent rounded">Filtering: {selectedBranch}</div>
              <button className="underline text-sm" onClick={() => setSelectedBranch(null)}>Clear filter</button>
            </div>
          )}

          <RecentTasks tasks={filteredTasks} />
          {config.widgets.includes('escalations') && can('escalations', 'read') && (
            <EscalationsPanel />
          )}
        </TabsContent>

        <TabsContent value="tasks">
          <RecentTasks tasks={tasksList} showFilters />
        </TabsContent>

        <TabsContent value="escalations">
          <EscalationsPanel showCreateButton />
        </TabsContent>

        {/* Add other tab contents */}
      </Tabs>

      {/* Quick Actions */}
      <QuickActions permissions={{ can }} />
    </div>
  );
}