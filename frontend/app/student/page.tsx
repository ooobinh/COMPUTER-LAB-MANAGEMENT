'use client';

import { FormEvent, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/layout/protected-route';
import StatusBadge from '@/components/ui/status-badge';
import { useAuth } from '@/lib/auth-context';
import { useLab } from '@/lib/lab-context';
import { IncidentSeverity } from '@/lib/types';

export default function StudentPage() {
  return (
    <ProtectedRoute allowedRoles={['student']}>
      <StudentDashboard />
    </ProtectedRoute>
  );
}

function StudentDashboard() {
  const router = useRouter();
  const { session, logout } = useAuth();
  const {
    rooms,
    getRoomComputers,
    getRoomAvailability,
    getStudentBookings,
    createRoomBooking,
    cancelBooking,
    createIncident,
  } = useLab();
  const studentName = session.user?.name || '';
  const studentBookings = getStudentBookings(studentName);
  const [bookingForm, setBookingForm] = useState({
    roomId: rooms[0]?.id || '',
    purpose: '',
    startTime: '',
    endTime: '',
  });
  const [incidentForm, setIncidentForm] = useState({
    roomId: rooms[0]?.id || '',
    computerId: '',
    title: '',
    description: '',
    severity: 'medium' as IncidentSeverity,
  });

  const incidentComputers = useMemo(
    () => getRoomComputers(incidentForm.roomId),
    [getRoomComputers, incidentForm.roomId]
  );

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const handleBookingSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!bookingForm.roomId || !bookingForm.purpose || !bookingForm.startTime || !bookingForm.endTime) return;

    createRoomBooking({
      roomId: bookingForm.roomId,
      studentName,
      purpose: bookingForm.purpose,
      startTime: bookingForm.startTime,
      endTime: bookingForm.endTime,
      status: 'scheduled',
    });
    setBookingForm((current) => ({ ...current, purpose: '', startTime: '', endTime: '' }));
  };

  const handleIncidentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!incidentForm.roomId || !incidentForm.computerId || !incidentForm.title || !incidentForm.description) return;

    const computer = incidentComputers.find((item) => item.id === incidentForm.computerId);
    createIncident({
      computerId: incidentForm.computerId,
      computerName: computer?.name || 'Unknown computer',
      title: incidentForm.title,
      description: incidentForm.description,
      severity: incidentForm.severity,
      status: 'open',
      reportedBy: studentName,
      assignedTo: null,
      resolvedAt: null,
      resolution: null,
    });
    setIncidentForm((current) => ({
      ...current,
      computerId: '',
      title: '',
      description: '',
      severity: 'medium',
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-sidebar">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Student Portal</p>
            <h1 className="text-2xl font-bold text-foreground">Computer Lab Booking</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-medium text-foreground">{session.user?.name}</p>
              <p className="text-xs text-muted-foreground">{session.user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-lg bg-destructive/10 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/20"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        <section>
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-foreground">Lab Rooms</h2>
            <p className="text-sm text-muted-foreground">View room and computer availability before booking.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {rooms.map((room) => {
              const availability = getRoomAvailability(room.id);
              const computers = getRoomComputers(room.id);
              return (
                <div key={room.id} className="rounded-lg border border-border bg-card p-5">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{room.name}</h3>
                      <p className="text-sm text-muted-foreground">{room.location}</p>
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {availability.operational}/{availability.total} ready
                    </span>
                  </div>
                  <div className="mb-4 grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="rounded-md bg-green-500/10 p-2 text-green-400">{availability.operational} Ready</div>
                    <div className="rounded-md bg-blue-500/10 p-2 text-blue-400">{availability.reserved} Booked</div>
                    <div className="rounded-md bg-yellow-500/10 p-2 text-yellow-400">{availability.maintenance} Service</div>
                    <div className="rounded-md bg-red-500/10 p-2 text-red-400">{availability.offline} Offline</div>
                  </div>
                  <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
                    {computers.map((computer) => (
                      <div key={computer.id} className="flex items-center justify-between gap-3 rounded-md border border-border/60 px-3 py-2">
                        <div>
                          <p className="text-sm font-medium text-foreground">{computer.name}</p>
                          <p className="text-xs text-muted-foreground">{computer.osVersion} - {computer.ram}</p>
                        </div>
                        <StatusBadge status={computer.status} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <form onSubmit={handleBookingSubmit} className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Book a Lab Room</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-foreground">Room</span>
                <select
                  value={bookingForm.roomId}
                  onChange={(event) => setBookingForm({ ...bookingForm, roomId: event.target.value })}
                  className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                >
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>{room.name}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-foreground">Purpose</span>
                <input
                  value={bookingForm.purpose}
                  onChange={(event) => setBookingForm({ ...bookingForm, purpose: event.target.value })}
                  className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Programming assignment"
                />
              </label>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-foreground">Start Time</span>
                  <input
                    type="datetime-local"
                    value={bookingForm.startTime}
                    onChange={(event) => setBookingForm({ ...bookingForm, startTime: event.target.value })}
                    className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-foreground">End Time</span>
                  <input
                    type="datetime-local"
                    value={bookingForm.endTime}
                    onChange={(event) => setBookingForm({ ...bookingForm, endTime: event.target.value })}
                    className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </label>
              </div>
              <button className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                Create Booking
              </button>
            </div>
          </form>

          <form onSubmit={handleIncidentSubmit} className="rounded-lg border border-border bg-card p-6">
            <h2 className="mb-4 text-xl font-semibold text-foreground">Report Computer Incident</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-foreground">Room</span>
                  <select
                    value={incidentForm.roomId}
                    onChange={(event) => setIncidentForm({ ...incidentForm, roomId: event.target.value, computerId: '' })}
                    className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {rooms.map((room) => (
                      <option key={room.id} value={room.id}>{room.name}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium text-foreground">Computer</span>
                  <select
                    value={incidentForm.computerId}
                    onChange={(event) => setIncidentForm({ ...incidentForm, computerId: event.target.value })}
                    className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="">Select computer</option>
                    {incidentComputers.map((computer) => (
                      <option key={computer.id} value={computer.id}>{computer.name}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-foreground">Title</span>
                <input
                  value={incidentForm.title}
                  onChange={(event) => setIncidentForm({ ...incidentForm, title: event.target.value })}
                  className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Keyboard not working"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-foreground">Severity</span>
                <select
                  value={incidentForm.severity}
                  onChange={(event) => setIncidentForm({ ...incidentForm, severity: event.target.value as IncidentSeverity })}
                  className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium text-foreground">Description</span>
                <textarea
                  value={incidentForm.description}
                  onChange={(event) => setIncidentForm({ ...incidentForm, description: event.target.value })}
                  rows={4}
                  className="w-full resize-none rounded-md border border-border bg-input px-3 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder="Describe the issue"
                />
              </label>
              <button className="w-full rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                Submit Incident
              </button>
            </div>
          </form>
        </section>

        <section className="rounded-lg border border-border bg-card p-6">
          <h2 className="mb-4 text-xl font-semibold text-foreground">Booking History</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">Room</th>
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">Purpose</th>
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">Start</th>
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">End</th>
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">Status</th>
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {studentBookings.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-3 py-6 text-center text-muted-foreground">No bookings yet.</td>
                  </tr>
                )}
                {studentBookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-border/50">
                    <td className="px-3 py-3 text-foreground">{booking.roomName || booking.computerId || 'Computer booking'}</td>
                    <td className="px-3 py-3 text-foreground">{booking.purpose}</td>
                    <td className="px-3 py-3 text-muted-foreground">{new Date(booking.startTime).toLocaleString()}</td>
                    <td className="px-3 py-3 text-muted-foreground">{new Date(booking.endTime).toLocaleString()}</td>
                    <td className="px-3 py-3"><StatusBadge status={booking.status} /></td>
                    <td className="px-3 py-3">
                      {booking.status === 'scheduled' && (
                        <button
                          onClick={() => cancelBooking(booking.id)}
                          className="text-sm font-medium text-destructive hover:text-destructive/80"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
