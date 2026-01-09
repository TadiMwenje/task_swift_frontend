// frontend/types/branch.ts
export interface Branch {
  id: string;
  name: string;
  location: string;
  managerId: string;
  managerName: string;
  status: 'active' | 'inactive';
  employees: number;
  tasks: number;
  performance: number;
  createdAt: string;
}