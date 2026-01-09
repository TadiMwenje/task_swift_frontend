"use client";

import React, { useEffect, useState } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { apiClient } from '@/lib/api/client';
import { useForm } from 'react-hook-form';

interface Props {
  template: any;
  onUpdated?: () => void;
}

export default function TemplateDetailsModal({ template, onUpdated }: Props) {
  const [open, setOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const { register, handleSubmit, reset, setValue } = useForm<any>({ defaultValues: {} });

  const { toast } = useToast();

  useEffect(() => {
    if (template) {
      reset({
        title: template.title,
        description: template.description,
        type: template.type,
        branch_id: template.branchId || '',
        items: (template.items || []).map((i: any) => i.text || i.title || '').join('\n'),
      });
    }
  }, [template, reset]);

  const onSubmit = async (values: any) => {
    if (!template?.id) return;
    setIsSaving(true);
    try {
      const lines = (values.items || '').split('\n').map((l: string) => l.trim()).filter((l: string) => l.length > 0);
      const items = lines.map((text: string) => ({ text, required: false, completed: false }));
      const payload = {
        title: values.title,
        description: values.description,
        type: values.type,
        branchId: values.branch_id || null,
        items,
      };
      await apiClient.updateChecklist(template.id, payload);
      setOpen(false);
      onUpdated?.();
    } catch (err: any) {
      console.error('Update template failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to update template';
      toast({ title: 'Update failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  // Archive/disable template
  const handleArchive = async () => {
    if (!template?.id) return;
    try {
      await apiClient.updateChecklist(template.id, { archived: true });
      setOpen(false);
      onUpdated?.();
    } catch (err: any) {
      console.error('Archive failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to archive template';
      toast({ title: 'Archive failed', description: String(message), variant: 'destructive' });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">View / Edit</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Template: {template?.title}</DialogTitle>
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
            <Label>Type</Label>
            <select {...register('type')} className="w-full p-2 border rounded">
              <option value="store-opening">Store Opening</option>
              <option value="safety">Safety</option>
              <option value="incident">Incident</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <Label>Branch</Label>
            <Input {...register('branch_id')} placeholder="branch id (optional)" />
          </div>

          <div>
            <Label>Items (one per line)</Label>
            <Textarea {...register('items')} />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
            <Button variant="ghost" onClick={handleArchive}>Archive</Button>
            <Button type="submit" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
