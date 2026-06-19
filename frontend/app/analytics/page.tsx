'use client';

import { useLab } from '@/lib/lab-context';
import MetricCard from '@/components/ui/metric-card';
import BookingTrendChart from '@/components/analytics/booking-trend-chart';
import MaintenanceTypeChart from '@/components/analytics/maintenance-type-chart';
import IncidentSeverityChart from '@/components/analytics/incident-severity-chart';
import SystemHealthChart from '@/components/analytics/system-health-chart';

export default function AnalyticsPage() {
  const { getStatistics, bookings, maintenance, incidents, computers } = useLab();
  const stats = getStatistics();

  // Calculate utilization
  const operationalRate = stats.totalComputers > 0 ? ((stats.operationalComputers / stats.totalComputers) * 100).toFixed(1) : 0;
  const bookingRate = stats.totalComputers > 0 ? ((stats.activeBookings / stats.totalComputers) * 100).toFixed(1) : 0;

  // Count maintenance types
  const preventiveCount = maintenance.filter((m) => m.type === 'preventive').length;
  const correctiveCount = maintenance.filter((m) => m.type === 'corrective').length;

  // Count incident severity
  const criticalCount = incidents.filter((i) => i.severity === 'critical').length;
  const completedBookings = bookings.filter((b) => b.status === 'completed').length;

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Analytics & Reports</h1>
        <p className="text-muted-foreground mt-1">System performance and utilization metrics</p>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="System Health"
          value={`${operationalRate}%`}
          icon="💚"
          color="green"
          description="Operational systems"
          trend="up"
          trendValue="from 87%"
        />
        <MetricCard
          title="Booking Utilization"
          value={`${bookingRate}%`}
          icon="📊"
          color="blue"
          description="Active bookings"
          trend="neutral"
          trendValue="vs target"
        />
        <MetricCard
          title="Maintenance Efficiency"
          value={`${completedBookings}`}
          icon="✅"
          color="green"
          description="Completed tasks"
          trend="up"
          trendValue="from last week"
        />
        <MetricCard
          title="Critical Issues"
          value={criticalCount}
          icon="🔴"
          color="red"
          description="Require immediate action"
          trend="down"
          trendValue="from 3"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BookingTrendChart />
        <MaintenanceTypeChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncidentSeverityChart />
        <SystemHealthChart />
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">Booking Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Total Bookings</span>
              <span className="font-bold text-primary">{stats.totalBookings}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Active</span>
              <span className="font-bold text-blue-400">{stats.activeBookings}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Completed</span>
              <span className="font-bold text-green-400">{completedBookings}</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">Maintenance Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Total Records</span>
              <span className="font-bold text-primary">{maintenance.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Preventive</span>
              <span className="font-bold text-blue-400">{preventiveCount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Corrective</span>
              <span className="font-bold text-yellow-400">{correctiveCount}</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">Incident Summary</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Total Incidents</span>
              <span className="font-bold text-primary">{stats.totalIncidents}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Open</span>
              <span className="font-bold text-red-400">{stats.openIncidents}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-foreground">Critical</span>
              <span className="font-bold text-red-500">{criticalCount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
