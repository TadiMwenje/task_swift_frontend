import { useState, useEffect } from 'react';
import { UserRole } from '@/types/user';

interface User {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export function useUserRole() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        console.error('Failed to parse user data:', error);
      }
    }
    setIsLoading(false);
  }, []);

  return { user, isLoading };
}