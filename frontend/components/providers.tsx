'use client';

import { AuthProvider } from '@/lib/auth-context';
import { LabProvider } from '@/lib/lab-context';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <LabProvider>
        {children}
      </LabProvider>
    </AuthProvider>
  );
}
