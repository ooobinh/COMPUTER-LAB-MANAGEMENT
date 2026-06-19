import DashboardNav from '@/components/layout/dashboard-nav';
import ProtectedRoute from '@/components/layout/protected-route';

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={['admin']}>
      <div className="min-h-screen bg-background flex">
        <DashboardNav />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}
