// frontend/types/checklist.ts
export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  required: boolean;
}

export interface Checklist {
  id: string;
  title: string;
  description: string;
  type: string;
  branchId: string;
  assignedTo: string;
  items: ChecklistItem[];
  dueDate: string;
  status: 'pending' | 'in-progress' | 'completed';
  completedAt?: string;
  createdAt: string;
}