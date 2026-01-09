import { useUserRole } from './use-user-role';

// Simple wrapper to provide a `useUser` hook for components that expect it
export function useUser() {
  const { user, isLoading } = useUserRole();
  return { user, isLoading };
}
