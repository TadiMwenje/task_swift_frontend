// frontend/types/escalation.ts
export type EscalationSeverity = 'low' | 'medium' | 'high' | 'critical';
export type EscalationStatus = 'open' | 'in-progress' | 'resolved' | 'closed';

export interface Escalation {
  id: string;
  title: string;
  description: string;
  severity: EscalationSeverity;
  status: EscalationStatus;
  reportedBy: string;
  reportedByName: string;
  branchId: string;
  branchName: string;
  assignedTo?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
}