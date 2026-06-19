'use client';

import { useLab } from '@/lib/lab-context';
import StatusBadge from '@/components/ui/status-badge';

export default function RecentBookings() {
  const { bookings } = useLab();

  // Sort by creation date and get recent 5
  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Bookings</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Student</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Purpose</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Time</th>
              <th className="text-left py-2 px-3 text-muted-foreground font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentBookings.map((booking) => (
              <tr key={booking.id} className="border-b border-border/50 hover:bg-primary/5 transition-colors">
                <td className="py-3 px-3 text-foreground">{booking.studentName}</td>
                <td className="py-3 px-3 text-foreground">{booking.purpose}</td>
                <td className="py-3 px-3 text-muted-foreground text-xs">
                  {formatDate(booking.startTime)}
                </td>
                <td className="py-3 px-3">
                  <StatusBadge status={booking.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
