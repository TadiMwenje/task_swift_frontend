"use client";

import React, { useEffect, useState } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { apiClient } from '@/lib/api/client';
import { useForm } from 'react-hook-form';

interface Props {
  user: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated?: () => void;
  onDeleted?: () => void;
}

export default function UserDetailsModal({ user, open, onOpenChange, onUpdated, onDeleted }: Props) {
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [branches, setBranches] = useState<any[]>([]);
  const { register, handleSubmit, reset } = useForm<any>({ defaultValues: user || {} });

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

  useEffect(() => {
    reset(user || {});
  }, [user, reset]);

  if (!user) return null;

  const onSubmit = async (values: any) => {
    setIsSaving(true);
    try {
      await apiClient.updateUser(user.id, values);
      onUpdated?.();
      onOpenChange(false);
    } catch (err: any) {
      console.error('Update user failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to update user';
      toast({ title: 'Update failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Delete this user?')) return;
    setIsDeleting(true);
    try {
      // Soft-delete not implemented server-side—attempt to set role to 'disabled' or call delete
      await apiClient.updateUser(user.id, { role: 'disabled' });
      onDeleted?.();
      onOpenChange(false);
    } catch (err: any) {
      console.error('Delete user failed', err?.response ?? err);
      const message = err?.response?.data?.message || err?.message || 'Failed to delete user';
      toast({ title: 'Delete failed', description: String(message), variant: 'destructive' });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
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
            <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>{isDeleting ? 'Deleting...' : 'Delete'}</Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isSaving}>{isSaving ? 'Saving...' : 'Save'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
