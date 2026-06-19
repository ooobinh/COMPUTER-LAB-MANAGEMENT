'use client';

import { useState } from 'react';
import { useLab } from '@/lib/lab-context';
import StatusBadge from '@/components/ui/status-badge';
import IncidentFormModal from '@/components/incidents/incident-form-modal';

export default function IncidentsPage() {
  const { incidents, updateIncidentStatus } = useLab();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'open' | 'in-progress' | 'resolved' | 'closed'>('all');
  const [showForm, setShowForm] = useState(false);

  const filteredIncidents =
    selectedFilter === 'all' ? incidents : incidents.filter((i) => i.status === selectedFilter);

  const statuses = ['open', 'in-progress', 'resolved', 'closed'] as const;
  const statusCounts = {
    all: incidents.length,
    open: incidents.filter((i) => i.status === 'open').length,
    'in-progress': incidents.filter((i) => i.status === 'in-progress').length,
    resolved: incidents.filter((i) => i.status === 'resolved').length,
    closed: incidents.filter((i) => i.status === 'closed').length,
  };

  const severityCounts = {
    critical: incidents.filter((i) => i.severity === 'critical').length,
    high: incidents.filter((i) => i.severity === 'high').length,
    medium: incidents.filter((i) => i.severity === 'medium').length,
    low: incidents.filter((i) => i.severity === 'low').length,
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: '2-digit',
    });
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Incident Management</h1>
          <p className="text-muted-foreground mt-1">Track and resolve system issues</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors"
        >
          Report Incident
        </button>
      </div>

      {/* Severity Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-red-500/30 rounded-lg p-4">
          <p className="text-xs text-muted-foreground">Critical</p>
          <p className="text-2xl font-bold text-red-400">{severityCounts.critical}</p>
        </div>
        <div className="bg-card border border-orange-500/30 rounded-lg p-4">
          <p className="text-xs text-muted-foreground">High</p>
          <p className="text-2xl font-bold text-orange-400">{severityCounts.high}</p>
        </div>
        <div className="bg-card border border-yellow-500/30 rounded-lg p-4">
          <p className="text-xs text-muted-foreground">Medium</p>
          <p className="text-2xl font-bold text-yellow-400">{severityCounts.medium}</p>
        </div>
        <div className="bg-card border border-blue-500/30 rounded-lg p-4">
          <p className="text-xs text-muted-foreground">Low</p>
          <p className="text-2xl font-bold text-blue-400">{severityCounts.low}</p>
        </div>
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

      {/* Incidents Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-sidebar/20">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Title</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Computer</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Reported By</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Severity</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Date</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredIncidents.slice(0, 20).map((incident) => (
                <tr
                  key={incident.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="py-3 px-4">
                    <p className="font-medium text-foreground">{incident.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{incident.description}</p>
                  </td>
                  <td className="py-3 px-4 text-foreground">{incident.computerName}</td>
                  <td className="py-3 px-4 text-muted-foreground">{incident.reportedBy}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={incident.severity} variant="severity" />
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge status={incident.status} variant="incident" />
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{formatDate(incident.createdAt)}</td>
                  <td className="py-3 px-4">
                    {incident.status === 'open' && (
                      <button
                        onClick={() => updateIncidentStatus(incident.id, 'in-progress')}
                        className="text-xs text-primary hover:text-primary/80 font-medium"
                      >
                        Assign
                      </button>
                    )}
                    {incident.status === 'in-progress' && (
                      <button
                        onClick={() => updateIncidentStatus(incident.id, 'resolved')}
                        className="text-xs text-green-400 hover:text-green-300 font-medium"
                      >
                        Resolve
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
      {showForm && <IncidentFormModal onClose={() => setShowForm(false)} />}
    </div>
  );
}
