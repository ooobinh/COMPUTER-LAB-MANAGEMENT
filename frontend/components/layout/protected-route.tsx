'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: Array<'admin' | 'student'>;
}) {
  const { session } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!session.isAuthenticated && !pathname.startsWith('/login')) {
      router.push('/login');
      return;
    }

    if (
      session.isAuthenticated &&
      allowedRoles &&
      session.user &&
      !allowedRoles.includes(session.user.role)
    ) {
      router.push(session.user.role === 'student' ? '/student' : '/dashboard');
    }
  }, [allowedRoles, pathname, router, session.isAuthenticated, session.user]);

  if (!session.isAuthenticated) {
    return null;
  }

  if (allowedRoles && session.user && !allowedRoles.includes(session.user.role)) {
    return null;
  }

  return <>{children}</>;
}
