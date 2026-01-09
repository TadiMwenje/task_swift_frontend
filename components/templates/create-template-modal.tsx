"use client";

import React, { useEffect, useState } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { apiClient } from '@/lib/api/client';
import { useForm } from 'react-hook-form';

interface Props {
  onCreated?: () => void;
}

export default function CreateTemplateModal({ onCreated }: Props) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [branches, setBranches] = useState<any[]>([]);
  const { register, handleSubmit, reset } = useForm<any>({ defaultValues: { title: '', description: '', type: 'store-opening', branch_id: '' } });

  const { toast } = useToast();

  useEffect(() => {
    async function fetchBranches() {
      try {
        const resp = await apiClient.getBranches();
        setBranches(resp.data || resp || []);
      } catch (err: any) {
        console.error('Failed to fetch branches', err?.response ?? err);

        toast({ title: 'Failed to load branches', description: err?.message || 'Could not load branches', variant: 'destructive' });
      }
    }
    fetchBranches();
  }, []);

  const onSubmit = async (values: any) => {
    setIsSubmitting(true);
    try {
      // Convert items textarea (one per line) into checklist items
      const itemsText: string = values.items || '';
      const lines = itemsText.split('\n').map((l: string) => l.trim()).filter((l: string) => l.length > 0);
      const items = lines.map((text: string, idx: number) => ({ text, completed: false, required: false }));

      const payload = {
        title: values.title,
        description: values.description,
        type: values.type,
        branchId: values.branch_id || null,
        items,
      };

      await apiClient.createChecklist(payload);
      reset();
      setOpen(false);
      onCreated?.();
    } catch (err: any) {
      console.error('Create checklist failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to create template';
      toast({ title: 'Create failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Create Template</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Template</DialogTitle>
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
            <select {...register('branch_id')} className="w-full p-2 border rounded">
              <option value="">Global / Unassigned</option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
          </div>

          <div>
            <Label>Items (one per line)</Label>
            <Textarea {...register('items')} placeholder="Unlock store entrance\nTurn on lights\nCheck cash registers" />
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
