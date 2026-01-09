"use client";

import React, { useState, useEffect } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { apiClient } from '@/lib/api/client';
import { useForm } from 'react-hook-form';

interface Props {
  onCreated?: () => void;
}

export default function CreateUserModal({ onCreated }: Props) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [branches, setBranches] = useState<any[]>([]);
  const { register, handleSubmit, reset } = useForm<any>({ defaultValues: { email: '', name: '', role: 'staff', branch_id: '' } });

  const { toast } = useToast();

  useEffect(() => {
    async function fetchBranches() {
      try {
        const resp = await apiClient.getBranches();
        setBranches(resp.data || []);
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
      await apiClient.createUser(values);
      reset();
      setOpen(false);
      onCreated?.();
    } catch (err: any) {
      console.error('Create user failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to create user';
      toast({ title: 'Create user failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Create User</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create User</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <div>
            <Label>Email</Label>
            <Input {...register('email', { required: true })} />
          </div>
          <div>
            <Label>Name</Label>
            <Input {...register('name')} />
          </div>
          <div>
            <Label>Role</Label>
            <select {...register('role')} className="w-full p-2 border rounded">
              <option value="admin">Admin</option>
              <option value="manager">Manager</option>
              <option value="team-leader">Team Leader</option>
              <option value="staff">Staff</option>
            </select>
          </div>
          <div>
            <Label>Branch</Label>
            <select {...register('branch_id')} className="w-full p-2 border rounded">
              <option value="">Unassigned</option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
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
