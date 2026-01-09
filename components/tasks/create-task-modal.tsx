"use client";

import React, { useState } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { tasksApi } from '@/lib/api/tasks';
import { useForm } from 'react-hook-form';
import { Task } from '@/types/task';

interface CreateTaskModalProps {
  onCreated?: (task: Task) => void;
}

export default function CreateTaskModal({ onCreated }: CreateTaskModalProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, reset } = useForm<Partial<Task>>({
    defaultValues: { title: '', description: '', priority: 'low', status: 'pending' },
  });

  const { toast } = useToast();

  const onSubmit = async (values: Partial<Task>) => {
    setIsSubmitting(true);
    try {
      const created = await tasksApi.create(values);
      reset();
      setOpen(false);
      onCreated?.(created);
    } catch (err: any) {
      // Log the full error object to make debugging easier (not just response)
      console.error('Create task failed', err);

      let message = 'Failed to create task';

      // Axios specific error handling
      if (err?.isAxiosError) {
        if (err.response) {
          const status = err.response.status;
          const data = err.response.data;
          message = data?.message || data?.error || JSON.stringify(data) || err.message || message;

          if (status === 500) {
            // Server error - check for common DB errors
            message = `${message} — server error (500). Check backend logs; if you see \"permission denied\" for tables, run the DB seed and apply GRANTs as described in db/seed-data.sql and project README.`;

            // Specific common Postgres column mismatch (camelCase vs snake_case)
            const serverText = typeof data === 'string' ? data : JSON.stringify(data);
            if (serverText && serverText.includes('column "createdBy"')) {
              message += ' It looks like the backend attempted to insert into a column named "createdBy" which does not exist on the tasks table. Fix option: change backend insert to use snake_case (created_by) OR add the column to the DB. Example SQL (dev): `ALTER TABLE tasks ADD COLUMN "createdBy" uuid;`';
            }
          }
        } else if (err.request) {
          // No response received
          message = 'No response from server — check backend is running and reachable.';
        } else {
          message = err.message || message;
        }
      } else {
        // Non-Axios error
        message = err?.message || message;
      }

      toast({ title: 'Create task failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gradient-primary">
          <span className="mr-2">+</span>
          Create Task
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Task</DialogTitle>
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
            <Label>Priority</Label>
            <Input {...register('priority')} />
          </div>
          <div>
            <Label>Due Date</Label>
            <Input type="date" {...register('dueDate')} />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create Task'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
