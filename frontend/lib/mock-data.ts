import { Computer, Booking, LabRoom, MaintenanceRecord, Incident } from './types';

// Mock computers data
export const mockComputers: Computer[] = [
  {
    id: 'comp-001',
    name: 'Lab Computer 1',
    assetTag: 'ASSET-001',
    spec: 'advanced',
    status: 'operational',
    osVersion: 'Ubuntu 22.04',
    processor: 'Intel i7-11700K',
    ram: '32GB',
    storage: '1TB SSD',
    lastMaintenanceDate: '2024-05-15',
    location: 'Lab A - Desk 1',
    createdAt: '2023-01-10',
  },
  {
    id: 'comp-002',
    name: 'Lab Computer 2',
    assetTag: 'ASSET-002',
    spec: 'advanced',
    status: 'operational',
    osVersion: 'Windows 11 Pro',
    processor: 'AMD Ryzen 9 5900X',
    ram: '32GB',
    storage: '1TB SSD',
    lastMaintenanceDate: '2024-06-01',
    location: 'Lab A - Desk 2',
    createdAt: '2023-01-10',
  },
  {
    id: 'comp-003',
    name: 'Lab Computer 3',
    assetTag: 'ASSET-003',
    spec: 'standard',
    status: 'operational',
    osVersion: 'Ubuntu 22.04',
    processor: 'Intel i5-10400',
    ram: '16GB',
    storage: '512GB SSD',
    lastMaintenanceDate: '2024-04-20',
    location: 'Lab A - Desk 3',
    createdAt: '2023-01-10',
  },
  {
    id: 'comp-004',
    name: 'Lab Computer 4',
    assetTag: 'ASSET-004',
    spec: 'standard',
    status: 'reserved',
    osVersion: 'Windows 11 Pro',
    processor: 'Intel i5-11400',
    ram: '16GB',
    storage: '512GB SSD',
    lastMaintenanceDate: '2024-05-10',
    location: 'Lab A - Desk 4',
    createdAt: '2023-01-10',
  },
  {
    id: 'comp-005',
    name: 'Lab Computer 5',
    assetTag: 'ASSET-005',
    spec: 'basic',
    status: 'maintenance',
    osVersion: 'Ubuntu 20.04',
    processor: 'Intel i5-8400',
    ram: '8GB',
    storage: '256GB SSD',
    lastMaintenanceDate: '2024-06-10',
    location: 'Lab B - Desk 1',
    createdAt: '2023-02-15',
  },
  {
    id: 'comp-006',
    name: 'Lab Computer 6',
    assetTag: 'ASSET-006',
    spec: 'basic',
    status: 'operational',
    osVersion: 'Windows 10',
    processor: 'Intel i3-9100F',
    ram: '8GB',
    storage: '256GB SSD',
    lastMaintenanceDate: '2024-03-25',
    location: 'Lab B - Desk 2',
    createdAt: '2023-02-15',
  },
  {
    id: 'comp-007',
    name: 'Lab Computer 7',
    assetTag: 'ASSET-007',
    spec: 'standard',
    status: 'operational',
    osVersion: 'Ubuntu 22.04',
    processor: 'Intel i7-10700',
    ram: '16GB',
    storage: '512GB SSD',
    lastMaintenanceDate: '2024-05-30',
    location: 'Lab B - Desk 3',
    createdAt: '2023-02-15',
  },
  {
    id: 'comp-008',
    name: 'Lab Computer 8',
    assetTag: 'ASSET-008',
    spec: 'advanced',
    status: 'offline',
    osVersion: 'Windows 11 Pro',
    processor: 'AMD Ryzen 9 3900XT',
    ram: '32GB',
    storage: '1TB SSD',
    lastMaintenanceDate: '2024-02-10',
    location: 'Lab B - Desk 4',
    createdAt: '2023-02-15',
  },
  {
    id: 'comp-009',
    name: 'Lab Computer 9',
    assetTag: 'ASSET-009',
    spec: 'standard',
    status: 'reserved',
    osVersion: 'Ubuntu 22.04',
    processor: 'Intel i7-9700K',
    ram: '16GB',
    storage: '512GB SSD',
    lastMaintenanceDate: '2024-06-05',
    location: 'Lab C - Desk 1',
    createdAt: '2023-03-20',
  },
  {
    id: 'comp-010',
    name: 'Lab Computer 10',
    assetTag: 'ASSET-010',
    spec: 'advanced',
    status: 'operational',
    osVersion: 'Windows 11 Pro',
    processor: 'Intel Xeon E5-2680',
    ram: '64GB',
    storage: '2TB SSD',
    lastMaintenanceDate: '2024-06-08',
    location: 'Lab C - Desk 2',
    createdAt: '2023-03-20',
  },
];

// Extend with more computers to reach 50+
export const extendedComputers: Computer[] = [
  ...mockComputers,
  ...Array.from({ length: 40 }, (_, i) => ({
    id: `comp-${String(i + 11).padStart(3, '0')}`,
    name: `Lab Computer ${i + 11}`,
    assetTag: `ASSET-${String(i + 11).padStart(3, '0')}`,
    spec: (['basic', 'standard', 'advanced'] as const)[i % 3],
    status: (['operational', 'reserved', 'maintenance', 'offline'] as const)[i % 4],
    osVersion: i % 2 === 0 ? 'Ubuntu 22.04' : 'Windows 11 Pro',
    processor: i % 3 === 0 ? 'Intel i7-11700K' : i % 3 === 1 ? 'AMD Ryzen 9 5900X' : 'Intel i5-10400',
    ram: i % 3 === 0 ? '32GB' : i % 3 === 1 ? '16GB' : '8GB',
    storage: i % 3 === 0 ? '1TB SSD' : i % 3 === 1 ? '512GB SSD' : '256GB SSD',
    lastMaintenanceDate: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    location: `Lab ${String.fromCharCode(65 + (i % 5))} - Desk ${(i % 10) + 1}`,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  })),
];

export const mockRooms: LabRoom[] = [
  {
    id: 'room-a',
    name: 'Lab A',
    location: 'Building 1 - Floor 2',
    capacity: 10,
    computerIds: extendedComputers.slice(0, 10).map((computer) => computer.id),
  },
  {
    id: 'room-b',
    name: 'Lab B',
    location: 'Building 1 - Floor 3',
    capacity: 10,
    computerIds: extendedComputers.slice(10, 20).map((computer) => computer.id),
  },
  {
    id: 'room-c',
    name: 'Lab C',
    location: 'Building 2 - Floor 1',
    capacity: 10,
    computerIds: extendedComputers.slice(20, 30).map((computer) => computer.id),
  },
  {
    id: 'room-d',
    name: 'Lab D',
    location: 'Building 2 - Floor 2',
    capacity: 10,
    computerIds: extendedComputers.slice(30, 40).map((computer) => computer.id),
  },
  {
    id: 'room-e',
    name: 'Lab E',
    location: 'Building 3 - Floor 1',
    capacity: 10,
    computerIds: extendedComputers.slice(40, 50).map((computer) => computer.id),
  },
];

// Mock bookings data
export const mockBookings: Booking[] = Array.from({ length: 100 }, (_, i) => {
  const startDate = new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000);
  const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000);
  return {
    id: `book-${String(i + 1).padStart(3, '0')}`,
    computerId: extendedComputers[i % extendedComputers.length].id,
    studentName: `Student ${i + 1}`,
    purpose: ['Programming Assignment', 'Database Project', 'Web Development', 'ML Training', 'System Admin'][i % 5],
    startTime: startDate.toISOString(),
    endTime: endDate.toISOString(),
    status: (['scheduled', 'in-progress', 'completed', 'cancelled'] as const)[i % 4],
    createdAt: new Date(startDate.getTime() - 24 * 60 * 60 * 1000).toISOString(),
  };
});

// Mock maintenance records
export const mockMaintenance: MaintenanceRecord[] = Array.from({ length: 30 }, (_, i) => {
  const startDate = new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000);
  const endDate = new Date(startDate.getTime() + (24 * 60 * 60 * 1000 + Math.random() * 5 * 24 * 60 * 60 * 1000));
  const computer = extendedComputers[i % extendedComputers.length];
  return {
    id: `maint-${String(i + 1).padStart(3, '0')}`,
    computerId: computer.id,
    computerName: computer.name,
    type: (['preventive', 'corrective', 'inspection'] as const)[i % 3],
    description: ['OS Updates', 'Hardware Check', 'Disk Cleanup', 'Memory Diagnostics', 'Network Configuration'][i % 5],
    status: (['scheduled', 'in-progress', 'completed', 'cancelled'] as const)[i % 4],
    technician: `Technician ${(i % 5) + 1}`,
    startDate: startDate.toISOString().split('T')[0],
    endDate: i % 4 === 0 ? null : endDate.toISOString().split('T')[0],
    notes: 'Maintenance performed successfully. All systems operational.',
    createdAt: new Date(startDate.getTime() - 24 * 60 * 60 * 1000).toISOString(),
  };
});

// Mock incidents
export const mockIncidents: Incident[] = Array.from({ length: 20 }, (_, i) => {
  const createdDate = new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000);
  const resolvedDate = i % 3 === 0 ? null : new Date(createdDate.getTime() + Math.random() * 7 * 24 * 60 * 60 * 1000);
  const computer = extendedComputers[i % extendedComputers.length];
  return {
    id: `inc-${String(i + 1).padStart(3, '0')}`,
    computerId: computer.id,
    computerName: computer.name,
    title: ['Boot Failure', 'Network Issue', 'Memory Error', 'Disk Full', 'Software Crash', 'Hardware Fault'][i % 6],
    description: 'Detailed description of the incident reported by user',
    severity: (['low', 'medium', 'high', 'critical'] as const)[i % 4],
    status: (['open', 'in-progress', 'resolved', 'closed'] as const)[i % 4],
    reportedBy: `User ${(i % 10) + 1}`,
    assignedTo: i % 2 === 0 ? `Technician ${(i % 5) + 1}` : null,
    createdAt: createdDate.toISOString(),
    resolvedAt: resolvedDate ? resolvedDate.toISOString() : null,
    resolution: i % 3 === 0 ? null : 'Incident was successfully resolved',
  };
});
