'use client';

import { useLab } from '@/lib/lab-context';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#ef4444', '#f97316', '#eab308', '#3b82f6'];

export default function IncidentSeverityChart() {
  const { incidents } = useLab();

  const data = [
    { name: 'Critical', value: incidents.filter((i) => i.severity === 'critical').length },
    { name: 'High', value: incidents.filter((i) => i.severity === 'high').length },
    { name: 'Medium', value: incidents.filter((i) => i.severity === 'medium').length },
    { name: 'Low', value: incidents.filter((i) => i.severity === 'low').length },
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Incidents by Severity</h3>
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
