'use client';

import { useLab } from '@/lib/lab-context';
import StatusBadge from '@/components/ui/status-badge';
import { useState } from 'react';

interface ComputerDetailModalProps {
  computerId: string;
  onClose: () => void;
}

export default function ComputerDetailModal({ computerId, onClose }: ComputerDetailModalProps) {
  const { getComputerById, updateComputerStatus, getComputerBookings, getComputerMaintenance, getComputerIncidents } =
    useLab();
  const computer = getComputerById(computerId);
  const bookings = getComputerBookings(computerId);
  const maintenance = getComputerMaintenance(computerId);
  const incidents = getComputerIncidents(computerId);

  if (!computer) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-card border border-border rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{computer.name}</h2>
              <p className="text-sm text-muted-foreground mt-1">{computer.assetTag}</p>
            </div>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Status Section */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Current Status</p>
              <div className="flex items-center gap-2">
                <StatusBadge status={computer.status} />
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Location</p>
              <p className="text-sm font-medium text-foreground">{computer.location}</p>
            </div>
          </div>

          {/* Hardware Specs */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Hardware Specifications</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Processor</p>
                <p className="font-medium text-foreground">{computer.processor}</p>
              </div>
              <div>
                <p className="text-muted-foreground">RAM</p>
                <p className="font-medium text-foreground">{computer.ram}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Storage</p>
                <p className="font-medium text-foreground">{computer.storage}</p>
              </div>
              <div>
                <p className="text-muted-foreground">OS Version</p>
                <p className="font-medium text-foreground">{computer.osVersion}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Type</p>
                <p className="font-medium text-foreground capitalize">{computer.spec}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Last Maintenance</p>
                <p className="font-medium text-foreground">
                  {new Date(computer.lastMaintenanceDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          {/* Activity Summary */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">{bookings.length}</p>
              <p className="text-xs text-muted-foreground">Bookings</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-400">{maintenance.length}</p>
              <p className="text-xs text-muted-foreground">Maintenance</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-red-400">{incidents.length}</p>
              <p className="text-xs text-muted-foreground">Incidents</p>
            </div>
          </div>

          {/* Close Button */}
          <div className="flex gap-2 pt-4 border-t border-border">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
