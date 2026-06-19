'use client';

import { useLab } from '@/lib/lab-context';
import StatusBadge from '@/components/ui/status-badge';

export default function RecentIncidents() {
  const { incidents } = useLab();

  // Sort by creation date and get recent 5
  const recentIncidents = [...incidents]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">Recent Incidents</h3>
      <div className="space-y-3">
        {recentIncidents.map((incident) => (
          <div
            key={incident.id}
            className="p-3 border border-border/50 rounded-lg hover:border-primary/30 transition-colors"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="font-medium text-foreground text-sm">{incident.title}</p>
              <StatusBadge status={incident.severity} variant="severity" />
            </div>
            <p className="text-xs text-muted-foreground">{incident.computerName}</p>
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-muted-foreground">
                {new Date(incident.createdAt).toLocaleDateString()}
              </span>
              <StatusBadge status={incident.status} variant="incident" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
