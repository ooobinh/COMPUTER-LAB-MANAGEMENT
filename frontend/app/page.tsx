'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

export default function Page() {
  const router = useRouter();
  const { session } = useAuth();

  useEffect(() => {
    if (session.isAuthenticated) {
      router.push(session.user?.role === 'student' ? '/student' : '/dashboard');
    } else {
      router.push('/login');
    }
  }, [router, session.isAuthenticated, session.user?.role]);

  return null;
}
