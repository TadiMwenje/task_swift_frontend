'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building2, Shield } from 'lucide-react';
import { apiClient } from '@/lib/api/client';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [lastRawResponse, setLastRawResponse] = useState<any>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // If a password is provided, use the standard login endpoint
      if (password) {
        // ApiClient.login sets token/user into localStorage already
        try {
          const data = await apiClient.login(email, password);
          setLastRawResponse({ success: true, data });
          // apiClient.login returns the data object
          if (data?.token) {
            localStorage.setItem('token', data.token);
          }
          if (data?.user) {
            localStorage.setItem('user', JSON.stringify(data.user));
          }
          router.push('/dashboard');
          return;
        } catch (err: any) {
          setLastRawResponse(err?.response || err);
          throw err;
        }
      }

      // Otherwise attempt SSO-style login (email-only)
      try {
        // Match backend route: POST /auth/sso
        const resp = await apiClient.post('/auth/sso', { email });
        setLastRawResponse(resp);
        const { data } = resp;
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push('/dashboard');
      } catch (err: any) {
        console.error('SSO login error:', err);
        setLastRawResponse(err?.response || err);
        // If SSO endpoint doesn't exist, give actionable feedback
        if (err.response?.status === 404) {
          setError('SSO endpoint not found on backend (404). Try entering your password below or check backend routes.');
          return;
        }
        if (err.response?.status === 500) {
          const serverMsg = err.response?.data?.error || 'Internal server error';
          setError(`SSO failed (500): ${serverMsg}. Check backend logs, DB, and JWT_SECRET.`);
          return;
        }
        throw err;
      }
    } catch (err: any) {
      console.error('Login error:', err);
      // Show server-provided error if present, otherwise network/axios message
      if (err.response?.status === 500) {
        const serverMsg = err.response?.data?.error || 'Internal server error';
        setError(`${serverMsg} (500). Check backend logs and environment (JWT_SECRET, DB).`);
      } else {
        setError(err.response?.data?.error || err.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isDev = process.env.NODE_ENV !== 'production';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-700 rounded-full">
              <Building2 className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">TaskSwift Login</CardTitle>
          <p className="text-sm text-muted-foreground">
            TaskSwift - Kuvimba Mining House
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@taskswift.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password (optional)</Label>
              <Input
                id="password"
                type="password"
                placeholder="Leave blank to use SSO"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Leave blank to use SSO; enter password to use legacy login.</p>
            </div>

            {error && (
              <div className="text-sm text-red-600 text-center">{error}</div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              <Shield className="mr-2 h-4 w-4" />
              {isLoading ? 'Signing in...' : 'Sign In Securely'}
            </Button>
          </form>

          {isDev && (
            <div className="mt-4 p-3 bg-slate-800 text-white text-xs rounded">
              <div className="flex items-center justify-between mb-2">
                <strong>Dev: last raw response</strong>
                <button
                  className="ml-2 underline"
                  onClick={() => { navigator.clipboard.writeText(JSON.stringify(lastRawResponse || {}, null, 2)); }}
                >Copy</button>
              </div>
              <pre className="text-xs max-h-40 overflow-auto">{JSON.stringify(lastRawResponse || '— no response yet —', null, 2)}</pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}