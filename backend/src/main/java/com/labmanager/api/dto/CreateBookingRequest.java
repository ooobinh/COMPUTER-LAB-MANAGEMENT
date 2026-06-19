package com.labmanager.api.dto;

import java.time.LocalDateTime;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateBookingRequest(
    @NotBlank String roomId,
    @NotBlank String studentId,
    @NotBlank String studentName,
    @NotBlank String purpose,
    @NotNull LocalDateTime startTime,
    @NotNull LocalDateTime endTime) {
}
