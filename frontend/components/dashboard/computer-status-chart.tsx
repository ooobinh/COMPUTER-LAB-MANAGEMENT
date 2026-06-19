'use client';

import { useLab } from '@/lib/lab-context';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#10b981', '#f59e0b', '#ef4444', '#3b82f6'];
const STATUS_LABELS = {
  operational: 'Operational',
  maintenance: 'Maintenance',
  offline: 'Offline',
  reserved: 'Reserved',
};

export default function ComputerStatusChart() {
  const { getStatistics } = useLab();
  const stats = getStatistics();

  const data = [
    { name: STATUS_LABELS.operational, value: stats.operationalComputers },
    { name: STATUS_LABELS.maintenance, value: stats.maintenanceComputers },
    { name: STATUS_LABELS.offline, value: stats.offlineComputers },
    { name: STATUS_LABELS.reserved, value: stats.reservedComputers },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Computer Status Distribution</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.18 0 0)',
                border: '1px solid oklch(1 0 0 / 8%)',
                borderRadius: '8px',
                color: 'oklch(0.95 0.01 0)',
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
