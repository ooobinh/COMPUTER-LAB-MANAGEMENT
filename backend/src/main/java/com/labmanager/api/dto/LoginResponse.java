package com.labmanager.api.dto;

import com.labmanager.api.model.User;

public record LoginResponse(
    User user,
    String token) {
}
