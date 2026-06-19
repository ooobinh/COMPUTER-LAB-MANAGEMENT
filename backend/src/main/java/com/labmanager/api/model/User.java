package com.labmanager.api.model;

public record User(
    String id,
    String email,
    String name,
    UserRole role) {
}
