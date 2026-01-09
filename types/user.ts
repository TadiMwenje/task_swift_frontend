export type UserRole = 'manager' | 'team-leader' | 'staff' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  branchId?: string;
  department?: string;
}