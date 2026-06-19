package com.labmanager.api.model;

import java.time.LocalDateTime;

public record Booking(
    String id,
    String roomId,
    String roomName,
    String studentId,
    String studentName,
    String purpose,
    LocalDateTime startTime,
    LocalDateTime endTime,
    BookingStatus status,
    LocalDateTime createdAt) {
}
