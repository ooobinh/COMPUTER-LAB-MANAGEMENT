'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Computer, Booking, LabRoom, MaintenanceRecord, Incident } from './types';
import { extendedComputers, mockBookings, mockMaintenance, mockIncidents, mockRooms } from './mock-data';

interface LabContextType {
  // Rooms
  rooms: LabRoom[];
  getRoomById: (id: string) => LabRoom | undefined;
  getRoomComputers: (roomId: string) => Computer[];
  getRoomAvailability: (roomId: string) => {
    total: number;
    operational: number;
    reserved: number;
    maintenance: number;
    offline: number;
  };

  // Computers
  computers: Computer[];
  getComputerById: (id: string) => Computer | undefined;
  updateComputerStatus: (id: string, status: Computer['status']) => void;

  // Bookings
  bookings: Booking[];
  getComputerBookings: (computerId: string) => Booking[];
  getStudentBookings: (studentName: string) => Booking[];
  createBooking: (booking: Omit<Booking, 'id' | 'createdAt'>) => void;
  createRoomBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'computerId'> & { roomId: string }) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  cancelBooking: (id: string) => void;

  // Maintenance
  maintenance: MaintenanceRecord[];
  getComputerMaintenance: (computerId: string) => MaintenanceRecord[];
  createMaintenance: (record: Omit<MaintenanceRecord, 'id' | 'createdAt'>) => void;
  updateMaintenanceStatus: (id: string, status: MaintenanceRecord['status']) => void;

  // Incidents
  incidents: Incident[];
  getComputerIncidents: (computerId: string) => Incident[];
  createIncident: (incident: Omit<Incident, 'id' | 'createdAt'>) => void;
  updateIncidentStatus: (id: string, status: Incident['status']) => void;
  updateIncidentResolution: (id: string, resolution: string) => void;

  // Analytics
  getStatistics: () => {
    totalComputers: number;
    operationalComputers: number;
    maintenanceComputers: number;
    offlineComputers: number;
    reservedComputers: number;
    totalBookings: number;
    activeBookings: number;
    completedBookings: number;
    totalIncidents: number;
    openIncidents: number;
  };
}

const LabContext = createContext<LabContextType | undefined>(undefined);

export function LabProvider({ children }: { children: React.ReactNode }) {
  const [rooms] = useState<LabRoom[]>(mockRooms);
  const [computers, setComputers] = useState<Computer[]>(extendedComputers);
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [maintenance, setMaintenance] = useState<MaintenanceRecord[]>(mockMaintenance);
  const [incidents, setIncidents] = useState<Incident[]>(mockIncidents);

  const getRoomById = useCallback(
    (id: string) => rooms.find((room) => room.id === id),
    [rooms]
  );

  const getRoomComputers = useCallback(
    (roomId: string) => {
      const room = rooms.find((item) => item.id === roomId);
      if (!room) return [];
      return computers.filter((computer) => room.computerIds.includes(computer.id));
    },
    [computers, rooms]
  );

  const getRoomAvailability = useCallback(
    (roomId: string) => {
      const roomComputers = getRoomComputers(roomId);
      return {
        total: roomComputers.length,
        operational: roomComputers.filter((computer) => computer.status === 'operational').length,
        reserved: roomComputers.filter((computer) => computer.status === 'reserved').length,
        maintenance: roomComputers.filter((computer) => computer.status === 'maintenance').length,
        offline: roomComputers.filter((computer) => computer.status === 'offline').length,
      };
    },
    [getRoomComputers]
  );

  const getComputerById = useCallback(
    (id: string) => computers.find((c) => c.id === id),
    [computers]
  );

  const updateComputerStatus = useCallback((id: string, status: Computer['status']) => {
    setComputers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    );
  }, []);

  const getComputerBookings = useCallback(
    (computerId: string) => bookings.filter((b) => b.computerId === computerId),
    [bookings]
  );

  const getStudentBookings = useCallback(
    (studentName: string) => bookings.filter((b) => b.studentName === studentName),
    [bookings]
  );

  const createBooking = useCallback((booking: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...booking,
      id: `book-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
  }, []);

  const createRoomBooking = useCallback((booking: Omit<Booking, 'id' | 'createdAt' | 'computerId'> & { roomId: string }) => {
    const room = rooms.find((item) => item.id === booking.roomId);
    const newBooking: Booking = {
      ...booking,
      roomName: room?.name || booking.roomName,
      id: `book-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
  }, [rooms]);

  const updateBookingStatus = useCallback((id: string, status: Booking['status']) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  }, []);

  const cancelBooking = useCallback((id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
    );
  }, []);

  const getComputerMaintenance = useCallback(
    (computerId: string) => maintenance.filter((m) => m.computerId === computerId),
    [maintenance]
  );

  const createMaintenance = useCallback((record: Omit<MaintenanceRecord, 'id' | 'createdAt'>) => {
    const newRecord: MaintenanceRecord = {
      ...record,
      id: `maint-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setMaintenance((prev) => [newRecord, ...prev]);
  }, []);

  const updateMaintenanceStatus = useCallback((id: string, status: MaintenanceRecord['status']) => {
    setMaintenance((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status, endDate: status === 'completed' ? new Date().toISOString().split('T')[0] : m.endDate } : m))
    );
  }, []);

  const getComputerIncidents = useCallback(
    (computerId: string) => incidents.filter((i) => i.computerId === computerId),
    [incidents]
  );

  const createIncident = useCallback((incident: Omit<Incident, 'id' | 'createdAt'>) => {
    const newIncident: Incident = {
      ...incident,
      id: `inc-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setIncidents((prev) => [newIncident, ...prev]);
  }, []);

  const updateIncidentStatus = useCallback((id: string, status: Incident['status']) => {
    setIncidents((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              status,
              resolvedAt: status === 'resolved' ? new Date().toISOString() : i.resolvedAt,
            }
          : i
      )
    );
  }, []);

  const updateIncidentResolution = useCallback((id: string, resolution: string) => {
    setIncidents((prev) =>
      prev.map((i) =>
        i.id === id
          ? {
              ...i,
              resolution,
              status: 'resolved',
              resolvedAt: new Date().toISOString(),
            }
          : i
      )
    );
  }, []);

  const getStatistics = useCallback(() => {
    return {
      totalComputers: computers.length,
      operationalComputers: computers.filter((c) => c.status === 'operational').length,
      maintenanceComputers: computers.filter((c) => c.status === 'maintenance').length,
      offlineComputers: computers.filter((c) => c.status === 'offline').length,
      reservedComputers: computers.filter((c) => c.status === 'reserved').length,
      totalBookings: bookings.length,
      activeBookings: bookings.filter((b) => b.status === 'in-progress').length,
      completedBookings: bookings.filter((b) => b.status === 'completed').length,
      totalIncidents: incidents.length,
      openIncidents: incidents.filter((i) => i.status === 'open').length,
    };
  }, [computers, bookings, incidents]);

  return (
    <LabContext.Provider
      value={{
        rooms,
        getRoomById,
        getRoomComputers,
        getRoomAvailability,
        computers,
        getComputerById,
        updateComputerStatus,
        bookings,
        getComputerBookings,
        getStudentBookings,
        createBooking,
        createRoomBooking,
        updateBookingStatus,
        cancelBooking,
        maintenance,
        getComputerMaintenance,
        createMaintenance,
        updateMaintenanceStatus,
        incidents,
        getComputerIncidents,
        createIncident,
        updateIncidentStatus,
        updateIncidentResolution,
        getStatistics,
      }}
    >
      {children}
    </LabContext.Provider>
  );
}

export function useLab() {
  const context = useContext(LabContext);
  if (context === undefined) {
    throw new Error('useLab must be used within a LabProvider');
  }
  return context;
}
