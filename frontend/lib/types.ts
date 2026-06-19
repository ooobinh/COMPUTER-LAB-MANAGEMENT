// Computer status types
export type ComputerStatus = 'operational' | 'maintenance' | 'offline' | 'reserved';
export type ComputerSpec = 'basic' | 'standard' | 'advanced';

// Computer interface
export interface Computer {
  id: string;
  name: string;
  assetTag: string;
  spec: ComputerSpec;
  status: ComputerStatus;
  osVersion: string;
  processor: string;
  ram: string;
  storage: string;
  lastMaintenanceDate: string;
  location: string;
  createdAt: string;
}

// Lab room interface
export interface LabRoom {
  id: string;
  name: string;
  location: string;
  capacity: number;
  computerIds: string[];
}

// Booking interface
export interface Booking {
  id: string;
  computerId?: string;
  roomId?: string;
  roomName?: string;
  studentName: string;
  purpose: string;
  startTime: string;
  endTime: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: string;
}

// Maintenance interface
export type MaintenanceType = 'preventive' | 'corrective' | 'inspection';
export type MaintenanceStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled';

export interface MaintenanceRecord {
  id: string;
  computerId: string;
  computerName: string;
  type: MaintenanceType;
  description: string;
  status: MaintenanceStatus;
  technician: string;
  startDate: string;
  endDate: string | null;
  notes: string;
  createdAt: string;
}

// Incident interface
export type IncidentSeverity = 'low' | 'medium' | 'high' | 'critical';
export type IncidentStatus = 'open' | 'in-progress' | 'resolved' | 'closed';

export interface Incident {
  id: string;
  computerId: string;
  computerName: string;
  title: string;
  description: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  reportedBy: string;
  assignedTo: string | null;
  createdAt: string;
  resolvedAt: string | null;
  resolution: string | null;
}

// Auth types
export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'student';
}

export interface AuthSession {
  user: AuthUser | null;
  isAuthenticated: boolean;
}
