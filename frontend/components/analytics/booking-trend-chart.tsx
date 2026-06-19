'use client';

import { useLab } from '@/lib/lab-context';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function BookingTrendChart() {
  const { bookings } = useLab();

  // Generate data for the last 30 days
  const data = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const dayStart = new Date(date);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(date);
    dayEnd.setHours(23, 59, 59, 999);

    const dayBookings = bookings.filter((b) => {
      const bookDate = new Date(b.createdAt);
      return bookDate >= dayStart && bookDate <= dayEnd;
    });

    return {
      date: dateStr,
      total: dayBookings.length,
      completed: dayBookings.filter((b) => b.status === 'completed').length,
      scheduled: dayBookings.filter((b) => b.status === 'scheduled').length,
    };
  });

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Booking Trends (30 Days)</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 10%)" />
            <XAxis
              dataKey="date"
              stroke="oklch(0.65 0 0)"
              style={{ fontSize: '12px' }}
            />
            <YAxis stroke="oklch(0.65 0 0)" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.18 0 0)',
                border: '1px solid oklch(1 0 0 / 8%)',
                borderRadius: '8px',
                color: 'oklch(0.95 0.01 0)',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="total"
              stroke="oklch(0.65 0.2 264)"
              strokeWidth={2}
              name="Total Bookings"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="completed"
              stroke="oklch(0.72 0.2 142)"
              strokeWidth={2}
              name="Completed"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
