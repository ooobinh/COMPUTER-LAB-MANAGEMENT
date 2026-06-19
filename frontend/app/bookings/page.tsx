'use client';

import { useState } from 'react';
import { useLab } from '@/lib/lab-context';
import StatusBadge from '@/components/ui/status-badge';
import BookingFormModal from '@/components/bookings/booking-form-modal';

export default function BookingsPage() {
  const { bookings, updateBookingStatus } = useLab();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'scheduled' | 'in-progress' | 'completed' | 'cancelled'>('all');
  const [showForm, setShowForm] = useState(false);

  const filteredBookings =
    selectedFilter === 'all' ? bookings : bookings.filter((b) => b.status === selectedFilter);

  const statuses = ['scheduled', 'in-progress', 'completed', 'cancelled'] as const;
  const statusCounts = {
    all: bookings.length,
    scheduled: bookings.filter((b) => b.status === 'scheduled').length,
    'in-progress': bookings.filter((b) => b.status === 'in-progress').length,
    completed: bookings.filter((b) => b.status === 'completed').length,
    cancelled: bookings.filter((b) => b.status === 'cancelled').length,
  };

  const formatTime = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Computer Bookings</h1>
          <p className="text-muted-foreground mt-1">View and manage all reservations</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors"
        >
          New Booking
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setSelectedFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedFilter === 'all'
              ? 'bg-primary/20 text-primary border border-primary/30'
              : 'bg-card border border-border hover:border-primary/50 text-foreground'
          }`}
        >
          All ({statusCounts.all})
        </button>
        {statuses.map((status) => (
          <button
            key={status}
            onClick={() => setSelectedFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedFilter === status
                ? 'bg-primary/20 text-primary border border-primary/30'
                : 'bg-card border border-border hover:border-primary/50 text-foreground'
            }`}
          >
            {status.replace('-', ' ').charAt(0).toUpperCase() + status.replace('-', ' ').slice(1)} ({statusCounts[status]})
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-sidebar/20">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Student</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Purpose</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Start Time</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">End Time</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.slice(0, 20).map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="py-3 px-4 font-medium text-foreground">{booking.studentName}</td>
                  <td className="py-3 px-4 text-foreground">{booking.purpose}</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{formatTime(booking.startTime)}</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{formatTime(booking.endTime)}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="py-3 px-4">
                    {booking.status === 'scheduled' && (
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                        className="text-xs text-destructive hover:text-destructive/80 font-medium"
                      >
                        Cancel
                      </button>
                    )}
                    {booking.status === 'in-progress' && (
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'completed')}
                        className="text-xs text-green-400 hover:text-green-300 font-medium"
                      >
                        Complete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form Modal */}
      {showForm && <BookingFormModal onClose={() => setShowForm(false)} />}
    </div>
  );
}
