'use client';

import { useState } from 'react';
import { useLab } from '@/lib/lab-context';
import { ComputerStatus } from '@/lib/types';
import StatusBadge from '@/components/ui/status-badge';
import ComputerDetailModal from '@/components/computers/computer-detail-modal';

export default function ComputersPage() {
  const { computers, updateComputerStatus } = useLab();
  const [selectedFilter, setSelectedFilter] = useState<ComputerStatus | 'all'>('all');
  const [selectedComputer, setSelectedComputer] = useState<string | null>(null);

  const filteredComputers =
    selectedFilter === 'all' ? computers : computers.filter((c) => c.status === selectedFilter);

  const statuses: ComputerStatus[] = ['operational', 'maintenance', 'offline', 'reserved'];
  const statusCounts = {
    all: computers.length,
    operational: computers.filter((c) => c.status === 'operational').length,
    maintenance: computers.filter((c) => c.status === 'maintenance').length,
    offline: computers.filter((c) => c.status === 'offline').length,
    reserved: computers.filter((c) => c.status === 'reserved').length,
  };

  return (
    <div className="p-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Computer Inventory</h1>
        <p className="text-muted-foreground mt-1">Manage all computers in your labs</p>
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
            {status.charAt(0).toUpperCase() + status.slice(1)} ({statusCounts[status]})
          </button>
        ))}
      </div>

      {/* Computers Table */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-sidebar/20">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Name</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Asset Tag</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Spec</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Location</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">OS</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredComputers.map((computer) => (
                <tr
                  key={computer.id}
                  className="border-b border-border/50 hover:bg-primary/5 transition-colors"
                >
                  <td className="py-3 px-4">
                    <button
                      onClick={() => setSelectedComputer(computer.id)}
                      className="font-medium text-primary hover:underline"
                    >
                      {computer.name}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{computer.assetTag}</td>
                  <td className="py-3 px-4 text-muted-foreground capitalize">{computer.spec}</td>
                  <td className="py-3 px-4 text-muted-foreground">{computer.location}</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{computer.osVersion}</td>
                  <td className="py-3 px-4">
                    <StatusBadge status={computer.status} />
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => setSelectedComputer(computer.id)}
                      className="text-primary hover:text-primary/80 text-xs font-medium"
                    >
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedComputer && (
        <ComputerDetailModal
          computerId={selectedComputer}
          onClose={() => setSelectedComputer(null)}
        />
      )}
    </div>
  );
}
