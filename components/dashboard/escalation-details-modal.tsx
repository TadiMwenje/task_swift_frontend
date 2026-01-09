"use client";

import React, { useEffect, useState } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { apiClient } from '@/lib/api/client';
import { useForm } from 'react-hook-form';

interface Escalation {
  id: string;
  title: string;
  description?: string;
  severity: string;
  status: string;
}

interface Props {
  escalation: Escalation | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated?: () => void;
  onDeleted?: () => void;
}

export default function EscalationDetailsModal({ escalation, open, onOpenChange, onUpdated, onDeleted }: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { register, handleSubmit, reset } = useForm<any>({ defaultValues: escalation || {} });

  const { toast } = useToast();

  useEffect(() => {
    reset(escalation || {});
  }, [escalation, reset]);

  if (!escalation) return null;

  const onSubmit = async (values: any) => {
    setIsSaving(true);
    try {
      await apiClient.updateEscalation(escalation.id, values);
      onUpdated?.();
      onOpenChange(false);
    } catch (err: any) {
      console.error('Update escalation failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to update escalation';
      toast({ title: 'Update escalation failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this escalation?')) return;
    setIsDeleting(true);
    try {
      await apiClient.updateEscalation(escalation.id, { status: 'closed' });
      onDeleted?.();
      onOpenChange(false);
    } catch (err: any) {
      console.error('Delete escalation failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to close/ delete escalation';
      toast({ title: 'Close escalation failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Escalation Details</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div>
            <Label>Title</Label>
            <Input {...register('title', { required: true })} />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea {...register('description')} />
          </div>
          <div>
            <Label>Status</Label>
            <select {...register('status')} className="w-full p-2 border rounded">
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
          <div>
            <Label>Severity</Label>
            <select {...register('severity')} className="w-full p-2 border rounded">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <DialogFooter>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>{isDeleting ? 'Closing...' : 'Close Escalation'}</Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
