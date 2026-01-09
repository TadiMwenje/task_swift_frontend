// frontend/lib/constants/roles.ts
import { UserRole } from '@/types/user';

export interface RoleConfig {
  title: string;
  description: string;
  tabs: string[];
  features: {
    canCreateTasks: boolean;
    canManageBranches: boolean;
    canViewAllTasks: boolean;
    canEscalate: boolean;
    canViewAnalytics: boolean;
    canManageUsers: boolean;
  };
}

export const ROLE_CONFIG: Record<UserRole, RoleConfig> = {
  manager: {
    title: 'Manager Dashboard',
    description: 'Complete overview of all operations',
    tabs: ['overview', 'analytics', 'operations', 'reports'],
    features: {
      canCreateTasks: true,
      canManageBranches: true,
      canViewAllTasks: true,
      canEscalate: true,
      canViewAnalytics: true,
      canManageUsers: true,
    },
  },
  'team-leader': {
    title: 'Team Leader Dashboard',
    description: 'Manage your team and daily operations',
    tabs: ['overview', 'team', 'tasks', 'escalations'],
    features: {
      canCreateTasks: true,
      canManageBranches: false,
      canViewAllTasks: false,
      canEscalate: true,
      canViewAnalytics: true,
      canManageUsers: false,
    },
  },
  staff: {
    title: 'My Dashboard',
    description: 'Your personal task overview',
    tabs: ['tasks', 'checklists', 'calendar'],
    features: {
      canCreateTasks: false,
      canManageBranches: false,
      canViewAllTasks: false,
      canEscalate: true,
      canViewAnalytics: false,
      canManageUsers: false,
    },
  },
  admin: {
    title: 'System Administration',
    description: 'System management and configuration',
    tabs: ['overview', 'users', 'system', 'integrations'],
    features: {
      canCreateTasks: true,
      canManageBranches: true,
      canViewAllTasks: true,
      canEscalate: true,
      canViewAnalytics: true,
      canManageUsers: true,
    },
  },
};