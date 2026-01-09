// frontend/lib/constants/permissions.ts
// Basic permission mapping derived from role features. Adjust as needed.
export const ROLE_PERMISSIONS: Record<string, Record<string, string[]>> = {
  manager: {
    tasks: ['create', 'edit', 'delete', 'view_all'],
    branches: ['view_all', 'manage'],
    escalations: ['create', 'read', 'escalate'],
    analytics: ['view'],
    users: ['manage'],
  },
  'team-leader': {
    tasks: ['create', 'edit'],
    branches: ['view_all'],
    escalations: ['create', 'read', 'escalate'],
    analytics: ['view'],
    users: [],
  },
  staff: {
    tasks: ['read'],
    branches: [],
    escalations: ['create', 'read'],
    analytics: [],
    users: [],
  },
  admin: {
    tasks: ['create', 'edit', 'delete', 'view_all'],
    branches: ['view_all', 'manage'],
    escalations: ['create', 'read', 'escalate'],
    analytics: ['view'],
    users: ['manage'],
  },
};
