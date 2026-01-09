'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Task } from '@/types/task';
import { CheckSquare, TrendingUp, Clock, AlertTriangle } from 'lucide-react';

interface TaskMetricsProps {
  tasks: Task[] | any;
}

export default function TaskMetrics({ tasks }: TaskMetricsProps) {
  const list: Task[] = Array.isArray(tasks) ? tasks : tasks?.recent || [];
  const total = list.length;
  const completed = list.filter((t: Task) => t.status === 'completed').length;
  const pending = list.filter((t: Task) => t.status === 'pending').length;
  const overdue = list.filter((t: Task) => t.status === 'overdue').length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const metrics = [
    {
      title: 'Total Tasks',
      value: total,
      icon: CheckSquare,
      description: `${completed} completed`,
      color: 'text-blue-600',
    },
    {
      title: 'Completion Rate',
      value: `${completionRate}%`,
      icon: TrendingUp,
      progress: completionRate,
      color: 'text-green-600',
    },
    {
      title: 'Pending',
      value: pending,
      icon: Clock,
      description: 'Requires attention',
      color: 'text-yellow-600',
    },
    {
      title: 'Overdue',
      value: overdue,
      icon: AlertTriangle,
      description: 'Immediate action',
      color: 'text-red-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric) => (
        <Card key={metric.title} className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
            <metric.icon className={`h-4 w-4 ${metric.color}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
            {metric.progress !== undefined && (
              <Progress value={metric.progress} className="h-2 mt-2" />
            )}
            {metric.description && (
              <p className="text-xs text-muted-foreground mt-1">{metric.description}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}