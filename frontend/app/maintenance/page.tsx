'use client';

import { useState } from 'react';
import { useLab } from '@/lib/lab-context';
import StatusBadge from '@/components/ui/status-badge';
import MaintenanceFormModal from '@/components/maintenance/maintenance-form-modal';

export default function MaintenancePage() {
  const { maintenance, updateMaintenanceStatus } = useLab();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'scheduled' | 'in-progress' | 'completed' | 'cancelled'>('all');
  const [showForm, setShowForm] = useState(false);

  const filteredRecords =
    selectedFilter === 'all' ? maintenance : maintenance.filter((m) => m.status === selectedFilter);

  const statuses = ['scheduled', 'in-progress', 'completed', 'cancelled'] as const;
  const statusCounts = {
    all: maintenance.length,
    scheduled: maintenance.filter((m) => m.status === 'scheduled').length,
    'in-progress': maintenance.filter((m) => m.status === 'in-progress').length,
    completed: maintenance.filter((m) => m.status === 'completed').length,
    cancelled: maintenance.filter((m) => m.status === 'cancelled').length,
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
          <h1 className="text-3xl font-bold text-foreground">Maintenance Management</h1>
          <p className="text-muted-foreground mt-1">Track maintenance tasks and schedules</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors"
        >
          Schedule Maintenance
        </button>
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

      {/* Maintenance Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-sidebar/20">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Computer</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Type</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Description</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Technician</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Start Date</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.slice(0, 20).map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="py-3 px-4 font-medium text-foreground">{record.computerName}</td>
                  <td className="py-3 px-4 text-foreground capitalize">{record.type}</td>
                  <td className="py-3 px-4 text-foreground">{record.description}</td>
                  <td className="py-3 px-4 text-muted-foreground">{record.technician}</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{formatDate(record.startDate)}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={record.status} variant="maintenance" />
                  </td>
                  <td className="py-3 px-4">
                    {record.status === 'scheduled' && (
                      <button
                        onClick={() => updateMaintenanceStatus(record.id, 'in-progress')}
                        className="text-xs text-primary hover:text-primary/80 font-medium"
                      >
                        Start
                      </button>
                    )}
                    {record.status === 'in-progress' && (
                      <button
                        onClick={() => updateMaintenanceStatus(record.id, 'completed')}
                        className="text-xs text-green-400 hover:text-green-300 font-medium"
                      >
                        Complete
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
      {showForm && <MaintenanceFormModal onClose={() => setShowForm(false)} />}
    </div>
  );
}
