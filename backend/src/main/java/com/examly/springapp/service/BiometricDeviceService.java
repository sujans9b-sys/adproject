package com.examly.springapp.service;

import com.examly.springapp.enums.DeviceStatus;
import com.examly.springapp.enums.DeviceType;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.BiometricDevice;
import com.examly.springapp.repository.BiometricDeviceRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BiometricDeviceService {

    private final BiometricDeviceRepository deviceRepository;

    public BiometricDeviceService(BiometricDeviceRepository deviceRepository) {
        this.deviceRepository = deviceRepository;
    }

    public List<BiometricDevice> getAllDevices() {
        return deviceRepository.findAll();
    }

    public BiometricDevice registerDevice(BiometricDevice device) {
        if (device.getDeviceName() == null || device.getDeviceName().isBlank()) {
            throw new IllegalArgumentException("Device name is required.");
        }
        if (device.getDeviceType() == null) {
            device.setDeviceType(DeviceType.FINGERPRINT);
        }
        device.setStatus(DeviceStatus.ONLINE);
        device.setBatteryLevel(100);
        device.setLastSync(LocalDateTime.now());
        return deviceRepository.save(device);
    }

    public BiometricDevice syncDevice(Long deviceId) {
        BiometricDevice device = deviceRepository.findById(deviceId)
                .orElseThrow(() -> new ResourceNotFoundException("Biometric device not found with ID: " + deviceId));
        
        device.setLastSync(LocalDateTime.now());
        device.setStatus(DeviceStatus.ONLINE);
        return deviceRepository.save(device);
    }
}
