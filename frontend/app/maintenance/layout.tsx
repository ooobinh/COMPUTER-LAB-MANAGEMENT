import AdminShell from '@/components/layout/admin-shell';

export default function MaintenanceLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
