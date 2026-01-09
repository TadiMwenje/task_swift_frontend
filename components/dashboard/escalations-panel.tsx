'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEscalations } from '@/lib/hooks/use-escalations';
import CreateEscalationModal from './create-escalation-modal';
import EscalationDetailsModal from './escalation-details-modal';
import { Button } from '@/components/ui/button';

interface EscalationsPanelProps {
  showCreateButton?: boolean;
}

export default function EscalationsPanel({ showCreateButton }: EscalationsPanelProps) {
  const { escalations, isLoading, error } = useEscalations();
  const [selected, setSelected] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const refresh = () => window.location.reload();

  return (
    <Card>
      <CardHeader className="flex items-center justify-between">
        <CardTitle>Escalations</CardTitle>
        {showCreateButton && <CreateEscalationModal onCreated={() => refresh()} />}
      </CardHeader>
      <CardContent>
        {error && <div className="text-sm text-red-600">{error}</div>}
        {isLoading ? (
          <div>Loading...</div>
        ) : (escalations?.length ?? 0) === 0 ? (
          <div className="text-sm text-muted-foreground">No escalations</div>
        ) : (
          <ul className="space-y-2">
            {(escalations || []).map((e: any) => (
              <li key={e.id} className="flex justify-between items-center">
                <button className="text-left flex-1" onClick={() => { setSelected(e); setOpen(true); }}>
                  <div className="font-medium">{e.title}</div>
                  <div className="text-xs text-muted-foreground">{e.severity} — {new Date(e.time).toLocaleString()}</div>
                </button>
                <div className="text-sm text-muted-foreground capitalize">{e.status}</div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      <EscalationDetailsModal escalation={selected} open={open} onOpenChange={(v) => setOpen(v)} onUpdated={() => refresh()} onDeleted={() => refresh()} />
    </Card>
  );
}
