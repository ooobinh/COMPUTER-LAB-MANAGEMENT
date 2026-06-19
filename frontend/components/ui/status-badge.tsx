import { ComputerStatus, IncidentSeverity, MaintenanceStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: ComputerStatus | string;
  variant?: 'computer' | 'severity' | 'maintenance' | 'booking' | 'incident';
}

const statusStyles: Record<string, string> = {
  // Computer statuses
  operational: 'bg-green-500/20 text-green-400 border-green-500/30',
  maintenance: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  offline: 'bg-red-500/20 text-red-400 border-red-500/30',
  reserved: 'bg-blue-500/20 text-blue-400 border-blue-500/30',

  // Booking statuses
  'scheduled': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  'in-progress': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'completed': 'bg-green-500/20 text-green-400 border-green-500/30',
  'cancelled': 'bg-red-500/20 text-red-400 border-red-500/30',

  // Severity levels
  low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  critical: 'bg-red-500/20 text-red-400 border-red-500/30',

  // Incident statuses
  open: 'bg-red-500/20 text-red-400 border-red-500/30',
  resolved: 'bg-green-500/20 text-green-400 border-green-500/30',
  closed: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

const statusLabels: Record<string, string> = {
  operational: 'Operational',
  maintenance: 'Maintenance',
  offline: 'Offline',
  reserved: 'Reserved',
  scheduled: 'Scheduled',
  'in-progress': 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
  open: 'Open',
  resolved: 'Resolved',
  closed: 'Closed',
};

export default function StatusBadge({ status, variant = 'computer' }: StatusBadgeProps) {
  const normalizedStatus = (status || 'unknown').toLowerCase();
  const style = statusStyles[normalizedStatus] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  const label = statusLabels[normalizedStatus] || status;

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${style}`}>
      {label}
    </span>
  );
}
