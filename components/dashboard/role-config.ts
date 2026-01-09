export const DASHBOARD_CONFIG: Record<string, { title: string; description: string; tabs: string[]; widgets: string[] }> = {
  manager: {
    title: 'Manager Dashboard',
    description: 'Complete overview of all operations',
    tabs: ['overview', 'analytics', 'operations', 'reports'],
    widgets: ['metrics', 'branches', 'tasks', 'escalations', 'analytics'],
  },
  'team-leader': {
    title: 'Team Leader Dashboard',
    description: 'Manage your team and daily operations',
    tabs: ['overview', 'team', 'tasks', 'escalations'],
    widgets: ['metrics', 'tasks', 'team', 'escalations'],
  },
  staff: {
    title: 'My Dashboard',
    description: 'Your personal task overview',
    tabs: ['tasks', 'checklists', 'calendar'],
    widgets: ['metrics', 'my-tasks', 'checklists'],
  },
  admin: {
    title: 'System Administration',
    description: 'System management and configuration',
    tabs: ['overview', 'users', 'system', 'integrations'],
    widgets: ['metrics', 'users', 'system-health', 'integrations'],
  },
};