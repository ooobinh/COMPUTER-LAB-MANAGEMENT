package com.labmanager.api.service;

import com.labmanager.api.dto.CreateBookingRequest;
import com.labmanager.api.dto.CreateIncidentRequest;
import com.labmanager.api.model.Booking;
import com.labmanager.api.model.BookingStatus;
import com.labmanager.api.model.Computer;
import com.labmanager.api.model.ComputerStatus;
import com.labmanager.api.model.Incident;
import com.labmanager.api.model.IncidentStatus;
import com.labmanager.api.model.LabRoom;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class LabDataService {
  private final Map<String, LabRoom> rooms = new ConcurrentHashMap<>();
  private final Map<String, Booking> bookings = new ConcurrentHashMap<>();
  private final Map<String, Incident> incidents = new ConcurrentHashMap<>();

  public LabDataService() {
    seedRooms();
  }

  public List<LabRoom> getRooms() {
    return new ArrayList<>(rooms.values());
  }

  public LabRoom getRoom(String id) {
    return Optional.ofNullable(rooms.get(id))
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Room not found"));
  }

  public List<Computer> getRoomComputers(String roomId) {
    return getRoom(roomId).computers();
  }

  public List<Booking> getBookings(String studentId) {
    return bookings.values().stream()
        .filter(booking -> studentId == null || booking.studentId().equals(studentId))
        .sorted((a, b) -> b.createdAt().compareTo(a.createdAt()))
        .toList();
  }

  public Booking createBooking(CreateBookingRequest request) {
    if (!request.endTime().isAfter(request.startTime())) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "End time must be after start time");
    }

    LabRoom room = getRoom(request.roomId());
    boolean overlaps = bookings.values().stream()
        .anyMatch(booking -> booking.roomId().equals(request.roomId())
            && booking.status() != BookingStatus.CANCELLED
            && request.startTime().isBefore(booking.endTime())
            && request.endTime().isAfter(booking.startTime()));

    if (overlaps) {
      throw new ResponseStatusException(HttpStatus.CONFLICT, "Room is already booked for this time");
    }

    Booking booking = new Booking(
        "book-" + UUID.randomUUID(),
        room.id(),
        room.name(),
        request.studentId(),
        request.studentName(),
        request.purpose(),
        request.startTime(),
        request.endTime(),
        BookingStatus.SCHEDULED,
        LocalDateTime.now());
    bookings.put(booking.id(), booking);
    return booking;
  }

  public Booking cancelBooking(String id, String studentId) {
    Booking booking = Optional.ofNullable(bookings.get(id))
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));

    if (studentId != null && !booking.studentId().equals(studentId)) {
      throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Students can cancel only their own bookings");
    }

    Booking cancelled = new Booking(
        booking.id(),
        booking.roomId(),
        booking.roomName(),
        booking.studentId(),
        booking.studentName(),
        booking.purpose(),
        booking.startTime(),
        booking.endTime(),
        BookingStatus.CANCELLED,
        booking.createdAt());
    bookings.put(cancelled.id(), cancelled);
    return cancelled;
  }

  public List<Incident> getIncidents(String reportedBy) {
    return incidents.values().stream()
        .filter(incident -> reportedBy == null || incident.reportedBy().equals(reportedBy))
        .sorted((a, b) -> b.createdAt().compareTo(a.createdAt()))
        .toList();
  }

  public Incident createIncident(CreateIncidentRequest request) {
    getRoom(request.roomId());
    Incident incident = new Incident(
        "inc-" + UUID.randomUUID(),
        request.roomId(),
        request.computerId(),
        request.title(),
        request.description(),
        request.severity(),
        IncidentStatus.OPEN,
        request.reportedBy(),
        LocalDateTime.now());
    incidents.put(incident.id(), incident);
    return incident;
  }

  private void seedRooms() {
    rooms.put("room-a", new LabRoom("room-a", "Lab A", "Building 1 - Floor 2", 24, List.of(
        new Computer("comp-001", "Lab A Computer 01", "ASSET-001", ComputerStatus.OPERATIONAL, "Intel i7", "32GB", "1TB SSD", "Ubuntu 22.04"),
        new Computer("comp-002", "Lab A Computer 02", "ASSET-002", ComputerStatus.RESERVED, "Intel i5", "16GB", "512GB SSD", "Windows 11"),
        new Computer("comp-003", "Lab A Computer 03", "ASSET-003", ComputerStatus.MAINTENANCE, "Intel i5", "16GB", "512GB SSD", "Ubuntu 22.04"))));
    rooms.put("room-b", new LabRoom("room-b", "Lab B", "Building 1 - Floor 3", 20, List.of(
        new Computer("comp-101", "Lab B Computer 01", "ASSET-101", ComputerStatus.OPERATIONAL, "Ryzen 7", "32GB", "1TB SSD", "Windows 11"),
        new Computer("comp-102", "Lab B Computer 02", "ASSET-102", ComputerStatus.OPERATIONAL, "Intel i5", "16GB", "512GB SSD", "Ubuntu 22.04"),
        new Computer("comp-103", "Lab B Computer 03", "ASSET-103", ComputerStatus.OFFLINE, "Intel i3", "8GB", "256GB SSD", "Windows 10"))));
    rooms.put("room-c", new LabRoom("room-c", "Lab C", "Building 2 - Floor 1", 30, List.of(
        new Computer("comp-201", "Lab C Computer 01", "ASSET-201", ComputerStatus.OPERATIONAL, "Intel Xeon", "64GB", "2TB SSD", "Ubuntu 22.04"),
        new Computer("comp-202", "Lab C Computer 02", "ASSET-202", ComputerStatus.OPERATIONAL, "Ryzen 9", "32GB", "1TB SSD", "Windows 11"),
        new Computer("comp-203", "Lab C Computer 03", "ASSET-203", ComputerStatus.RESERVED, "Intel i7", "32GB", "1TB SSD", "Ubuntu 22.04"))));
  }
}
