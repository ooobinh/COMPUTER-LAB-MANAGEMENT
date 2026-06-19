package com.labmanager.api.controller;

import com.labmanager.api.dto.CreateIncidentRequest;
import com.labmanager.api.model.Incident;
import com.labmanager.api.service.LabDataService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/incidents")
public class IncidentController {
  private final LabDataService labDataService;

  public IncidentController(LabDataService labDataService) {
    this.labDataService = labDataService;
  }

  @GetMapping
  public List<Incident> getIncidents(@RequestParam(required = false) String reportedBy) {
    return labDataService.getIncidents(reportedBy);
  }

  @PostMapping
  public Incident createIncident(@Valid @RequestBody CreateIncidentRequest request) {
    return labDataService.createIncident(request);
  }
}
