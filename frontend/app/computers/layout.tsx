import AdminShell from '@/components/layout/admin-shell';

export default function ComputersLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
