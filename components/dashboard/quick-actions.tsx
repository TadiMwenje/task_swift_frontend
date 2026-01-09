'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface QuickActionsProps {
  permissions: { can: (resource: string, action: string) => boolean };
}

import CreateTaskModal from '@/components/tasks/create-task-modal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function QuickActions({ permissions }: QuickActionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {permissions.can('tasks', 'create') && (
          <CreateTaskModal onCreated={() => window.location.reload()} />
        )}
        <Link href="/dashboard#analytics">
          <Button variant="outline">View Analytics</Button>
        </Link>
        <div className="text-xs text-muted-foreground">Other quick actions will be added here.</div>
      </CardContent>
    </Card>
  );
}
