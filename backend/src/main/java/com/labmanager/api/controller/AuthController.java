package com.labmanager.api.controller;

import com.labmanager.api.dto.LoginRequest;
import com.labmanager.api.dto.LoginResponse;
import com.labmanager.api.model.User;
import com.labmanager.api.model.UserRole;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
  private static final Map<String, DemoAccount> ACCOUNTS = Map.of(
      "admin@labmanager.local", new DemoAccount("password123", new User("admin-001", "admin@labmanager.local", "Lab Manager", UserRole.ADMIN)),
      "student@labmanager.local", new DemoAccount("student123", new User("student-001", "student@labmanager.local", "Student User", UserRole.STUDENT)));

  @PostMapping("/login")
  public LoginResponse login(@Valid @RequestBody LoginRequest request) {
    DemoAccount account = ACCOUNTS.get(request.email());
    if (account == null || !account.password().equals(request.password())) {
      throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
    }

    return new LoginResponse(account.user(), "demo-token-" + account.user().id());
  }

  private record DemoAccount(String password, User user) {
  }
}
