"use client";

import React, { useState, useEffect } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api/client';
import CreateUserModal from '@/components/users/create-user-modal';
import UserDetailsModal from '@/components/users/user-details-modal';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const { toast } = useToast();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const resp = await apiClient.getUsers();
      setUsers(resp.data || []);
    } catch (err: any) {
      console.error('Failed to fetch users', err?.response ?? err);
      toast({ title: 'Failed to load users', description: err?.message || 'Could not fetch users', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-sm text-muted-foreground">Create and manage system users and branch assignments.</p>
        </div>
        <CreateUserModal onCreated={() => fetchUsers()} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <tr>
                  <TableHead>Email</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Actions</TableHead>
                </tr>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.name}</TableCell>
                    <TableCell>{u.role}</TableCell>
                    <TableCell>{u.branch_name || u.branchId || '—'}</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm" onClick={() => { setSelected(u); setOpen(true); }}>Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <UserDetailsModal user={selected} open={open} onOpenChange={(v) => { setOpen(v); if (!v) fetchUsers(); }} onUpdated={() => fetchUsers()} onDeleted={() => fetchUsers()} />
    </div>
  );
}