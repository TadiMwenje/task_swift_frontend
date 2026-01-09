"use client";

import React, { useState } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { apiClient } from '@/lib/api/client';
import { useForm } from 'react-hook-form';

interface CreateEscalationModalProps {
  onCreated?: () => void;
}

export default function CreateEscalationModal({ onCreated }: CreateEscalationModalProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset } = useForm<any>({ defaultValues: { title: '', description: '', severity: 'low' } });

  const { toast } = useToast();

  const onSubmit = async (values: any) => {
    setIsSubmitting(true);
    try {
      await apiClient.createEscalation(values);
      reset();
      setOpen(false);
      onCreated?.();
    } catch (err: any) {
      console.error('Create escalation failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to create escalation';
      toast({ title: 'Create escalation failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Create Escalation</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Escalation</DialogTitle>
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
            <Label>Severity</Label>
            <select {...register('severity')} className="w-full p-2 border rounded">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Creating...' : 'Create'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
