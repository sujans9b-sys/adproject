package com.examly.springapp.controller;

import com.examly.springapp.model.BiometricDevice;
import com.examly.springapp.service.BiometricDeviceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/devices")
public class BiometricDeviceController {

    private final BiometricDeviceService deviceService;

    public BiometricDeviceController(BiometricDeviceService deviceService) {
        this.deviceService = deviceService;
    }

    @GetMapping
    public ResponseEntity<List<BiometricDevice>> getAllDevices() {
        return ResponseEntity.ok(deviceService.getAllDevices());
    }

    @PostMapping("/register")
    public ResponseEntity<BiometricDevice> registerDevice(@RequestBody BiometricDevice device) {
        return new ResponseEntity<>(deviceService.registerDevice(device), HttpStatus.CREATED);
    }

    @PostMapping("/sync/{id}")
    public ResponseEntity<BiometricDevice> syncDevice(@PathVariable Long id) {
        return ResponseEntity.ok(deviceService.syncDevice(id));
    }
}
