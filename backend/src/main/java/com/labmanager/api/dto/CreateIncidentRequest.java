package com.labmanager.api.dto;

import com.labmanager.api.model.IncidentSeverity;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateIncidentRequest(
    @NotBlank String roomId,
    @NotBlank String computerId,
    @NotBlank String title,
    @NotBlank String description,
    @NotNull IncidentSeverity severity,
    @NotBlank String reportedBy) {
}
