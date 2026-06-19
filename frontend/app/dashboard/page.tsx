'use client';

import { useLab } from '@/lib/lab-context';
import MetricCard from '@/components/ui/metric-card';
import RecentBookings from '@/components/dashboard/recent-bookings';
import RecentIncidents from '@/components/dashboard/recent-incidents';
import ComputerStatusChart from '@/components/dashboard/computer-status-chart';

export default function DashboardPage() {
  const { getStatistics } = useLab();
  const stats = getStatistics();

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome to the Lab Manager System</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Computers"
          value={stats.totalComputers}
          icon="💻"
          color="blue"
          description="Across all labs"
        />
        <MetricCard
          title="Operational"
          value={stats.operationalComputers}
          icon="✅"
          color="green"
          description="Ready to use"
        />
        <MetricCard
          title="In Maintenance"
          value={stats.maintenanceComputers}
          icon="🔧"
          color="yellow"
          description="Under service"
        />
        <MetricCard
          title="Offline"
          value={stats.offlineComputers}
          icon="⛔"
          color="red"
          description="Unavailable"
        />
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          title="Active Bookings"
          value={stats.activeBookings}
          icon="📅"
          color="purple"
          description={`of ${stats.totalBookings} total`}
        />
        <MetricCard
          title="Open Incidents"
          value={stats.openIncidents}
          icon="⚠️"
          color="red"
          description={`of ${stats.totalIncidents} total`}
        />
        <MetricCard
          title="Reserved Systems"
          value={stats.reservedComputers}
          icon="🔒"
          color="blue"
          description="Currently reserved"
        />
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ComputerStatusChart />
        </div>
        <div>
          <RecentIncidents />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentBookings />
    </div>
  );
}
