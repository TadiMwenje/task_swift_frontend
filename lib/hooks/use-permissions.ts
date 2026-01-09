import { useUser } from '@/lib/hooks/use-user';
import { ROLE_PERMISSIONS } from '@/lib/constants/permissions';

export const usePermissions = () => {
  const { user } = useUser();

  const can = (resource: string, action: string): boolean => {
    if (!user) return false;
    
    const permissions = ROLE_PERMISSIONS[user.role];
    return permissions?.[resource]?.includes(action) || false;
  };

  return { can };
};
