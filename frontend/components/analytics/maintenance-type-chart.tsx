'use client';

import { useLab } from '@/lib/lab-context';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function MaintenanceTypeChart() {
  const { maintenance } = useLab();

  const data = [
    {
      type: 'Preventive',
      count: maintenance.filter((m) => m.type === 'preventive').length,
      completed: maintenance.filter((m) => m.type === 'preventive' && m.status === 'completed').length,
    },
    {
      type: 'Corrective',
      count: maintenance.filter((m) => m.type === 'corrective').length,
      completed: maintenance.filter((m) => m.type === 'corrective' && m.status === 'completed').length,
    },
    {
      type: 'Inspection',
      count: maintenance.filter((m) => m.type === 'inspection').length,
      completed: maintenance.filter((m) => m.type === 'inspection' && m.status === 'completed').length,
    },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Maintenance by Type</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 10%)" />
            <XAxis dataKey="type" stroke="oklch(0.65 0 0)" style={{ fontSize: '12px' }} />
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
            <Bar dataKey="count" fill="oklch(0.65 0.2 264)" name="Total" />
            <Bar dataKey="completed" fill="oklch(0.72 0.2 142)" name="Completed" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
