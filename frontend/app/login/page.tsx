'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import LoginForm from '@/components/auth/login-form';

export default function LoginPage() {
  const router = useRouter();
  const { session } = useAuth();

  useEffect(() => {
    if (session.isAuthenticated) {
      router.push(session.user?.role === 'student' ? '/student' : '/dashboard');
    }
  }, [router, session.isAuthenticated, session.user?.role]);

  if (session.isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2 text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 mb-4">
              <svg
                className="w-6 h-6 text-primary"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-foreground">Lab Manager</h1>
            <p className="text-muted-foreground">Computer Lab Management System</p>
          </div>

          {/* Login Form */}
          <LoginForm />

          {/* Demo Credentials */}
          <div className="p-4 bg-card rounded-lg border border-border">
            <p className="text-sm font-medium text-foreground mb-2">Demo Credentials:</p>
            <div className="space-y-1 text-xs text-muted-foreground font-mono">
              <p>
                <span className="text-accent">Admin:</span> admin@labmanager.local / password123
              </p>
              <p>
                <span className="text-accent">Student:</span> student@labmanager.local / student123
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
