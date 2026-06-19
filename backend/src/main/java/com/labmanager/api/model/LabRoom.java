package com.labmanager.api.model;

import java.util.List;

public record LabRoom(
    String id,
    String name,
    String location,
    int capacity,
    List<Computer> computers) {
  public long availableComputers() {
    return computers.stream().filter(computer -> computer.status() == ComputerStatus.OPERATIONAL).count();
  }
}
