"use client";

import React, { useState, useEffect } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { tasksApi } from '@/lib/api/tasks';
import { Task } from '@/types/task';
import { useForm } from 'react-hook-form';

interface TaskDetailsModalProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated?: (task: Task) => void;
  onDeleted?: (id: string) => void;
}

export default function TaskDetailsModal({ task, open, onOpenChange, onUpdated, onDeleted }: TaskDetailsModalProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const { register, handleSubmit, reset } = useForm<Partial<Task>>({
    defaultValues: task || {},
  });

  const { toast } = useToast();

  useEffect(() => {
    reset(task || {});
  }, [task, reset]);

  const onSubmit = async (values: Partial<Task>) => {
    if (!task) return;
    setIsSaving(true);
    try {
      const updated = await tasksApi.update(task.id, values);
      onUpdated?.(updated);
      onOpenChange(false);
    } catch (err: any) {
      console.error('Update failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to update task';
      toast({ title: 'Update failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!task) return;
    if (!confirm('Delete this task? This cannot be undone.')) return;
    setIsDeleting(true);
    try {
      await tasksApi.delete(task.id);
      onDeleted?.(task.id);
      onOpenChange(false);
    } catch (err: any) {
      console.error('Delete failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to delete task';
      toast({ title: 'Delete failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsDeleting(false);
    }
  };

  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Task Details</DialogTitle>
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
            <Input {...register('status')} />
          </div>
          <div>
            <Label>Priority</Label>
            <Input {...register('priority')} />
          </div>

          <DialogFooter>
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>{isDeleting ? 'Deleting...' : 'Delete'}</Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
