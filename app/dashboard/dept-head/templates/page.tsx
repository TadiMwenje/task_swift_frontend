"use client";

import React, { useEffect, useState } from 'react';
import { useToast } from '@/lib/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { apiClient } from '@/lib/api/client';
import CreateTemplateModal from '@/components/templates/create-template-modal';
import TemplateDetailsModal from '@/components/templates/template-details-modal';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

export default function TemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [branches, setBranches] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const { toast } = useToast();

  const fetchTemplates = async () => {
    try {
      setLoading(true);
      const resp = await apiClient.getChecklists();
      const data = resp.data || resp || [];
      // Filter out archived templates (if archived flag present)
      const active = data.filter((t: any) => !t.archived);
      setTemplates(active);
    } catch (err: any) {
      console.error('Failed to fetch templates', err?.response ?? err);
      toast({ title: 'Failed to load templates', description: err?.message || 'Could not fetch templates', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const fetchBranches = async () => {
    try {
      const resp = await apiClient.getBranches();
      const items = resp.data || resp || [];
      const map: Record<string, any> = {};
      items.forEach((b: any) => (map[b.id] = b));
      setBranches(map);
    } catch (err: any) {
      console.error('Failed to fetch branches', err?.response ?? err);
      toast({ title: 'Failed to load branches', description: err?.message || 'Could not fetch branches', variant: 'destructive' });
    }
  };

  useEffect(() => {
    fetchTemplates();
    fetchBranches();
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold">Templates</h1>
          <p className="text-sm text-muted-foreground">Create and manage checklist templates used across branches.</p>
        </div>
        <CreateTemplateModal onCreated={() => fetchTemplates()} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Templates</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <Table>
              <TableHeader>
                <tr>
                  <TableHead>Title</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Actions</TableHead>
                </tr>
              </TableHeader>
              <TableBody>
                {templates.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell>{t.title}</TableCell>
                    <TableCell>{t.type}</TableCell>
                    <TableCell>{branches[t.branchId]?.name || 'Global'}</TableCell>
                    <TableCell>{(t.items || []).length}</TableCell>
                    <TableCell>
                      <TemplateDetailsModal template={t} onUpdated={() => fetchTemplates()} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
