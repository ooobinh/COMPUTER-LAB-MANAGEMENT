package com.labmanager.api.model;

public record Computer(
    String id,
    String name,
    String assetTag,
    ComputerStatus status,
    String processor,
    String ram,
    String storage,
    String osVersion) {
}
