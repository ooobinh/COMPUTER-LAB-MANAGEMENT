'use client';

import { useLab } from '@/lib/lab-context';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function SystemHealthChart() {
  const { getStatistics } = useLab();
  const stats = getStatistics();

  const data = [
    {
      category: 'Operational',
      value: stats.operationalComputers,
      percentage: ((stats.operationalComputers / stats.totalComputers) * 100).toFixed(1),
    },
    {
      category: 'Reserved',
      value: stats.reservedComputers,
      percentage: ((stats.reservedComputers / stats.totalComputers) * 100).toFixed(1),
    },
    {
      category: 'Maintenance',
      value: stats.maintenanceComputers,
      percentage: ((stats.maintenanceComputers / stats.totalComputers) * 100).toFixed(1),
    },
    {
      category: 'Offline',
      value: stats.offlineComputers,
      percentage: ((stats.offlineComputers / stats.totalComputers) * 100).toFixed(1),
    },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">System Health Overview</h3>
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.category}>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-foreground">{item.category}</span>
              <span className="text-sm font-medium text-primary">
                {item.value} ({item.percentage}%)
              </span>
            </div>
            <div className="h-2 bg-sidebar rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
