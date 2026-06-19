package com.labmanager.api.controller;

import com.labmanager.api.dto.CreateBookingRequest;
import com.labmanager.api.model.Booking;
import com.labmanager.api.service.LabDataService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {
  private final LabDataService labDataService;

  public BookingController(LabDataService labDataService) {
    this.labDataService = labDataService;
  }

  @GetMapping
  public List<Booking> getBookings(@RequestParam(required = false) String studentId) {
    return labDataService.getBookings(studentId);
  }

  @PostMapping
  public Booking createBooking(@Valid @RequestBody CreateBookingRequest request) {
    return labDataService.createBooking(request);
  }

  @PatchMapping("/{id}/cancel")
  public Booking cancelBooking(
      @PathVariable String id,
      @RequestParam(required = false) String studentId) {
    return labDataService.cancelBooking(id, studentId);
  }
}
