package com.labmanager.api.controller;

import com.labmanager.api.model.Computer;
import com.labmanager.api.model.LabRoom;
import com.labmanager.api.service.LabDataService;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/rooms")
public class RoomController {
  private final LabDataService labDataService;

  public RoomController(LabDataService labDataService) {
    this.labDataService = labDataService;
  }

  @GetMapping
  public List<LabRoom> getRooms() {
    return labDataService.getRooms();
  }

  @GetMapping("/{id}")
  public LabRoom getRoom(@PathVariable String id) {
    return labDataService.getRoom(id);
  }

  @GetMapping("/{id}/computers")
  public List<Computer> getRoomComputers(@PathVariable String id) {
    return labDataService.getRoomComputers(id);
  }
}
