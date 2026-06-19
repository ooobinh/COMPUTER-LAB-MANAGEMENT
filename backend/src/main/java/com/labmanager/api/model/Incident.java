package com.labmanager.api.model;

import java.time.LocalDateTime;

public record Incident(
    String id,
    String roomId,
    String computerId,
    String title,
    String description,
    IncidentSeverity severity,
    IncidentStatus status,
    String reportedBy,
    LocalDateTime createdAt) {
}
