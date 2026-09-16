package com.examly.springapp.model;

import com.examly.springapp.enums.DeviceStatus;
import com.examly.springapp.enums.DeviceType;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "biometric_devices")
public class BiometricDevice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String deviceName;

    @Column(nullable = false)
    private String location;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DeviceType deviceType;

    private LocalDateTime lastSync;
    private Integer batteryLevel;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DeviceStatus status;

    public BiometricDevice() {}

    public BiometricDevice(Long id, String deviceName, String location, DeviceType deviceType, LocalDateTime lastSync, Integer batteryLevel, DeviceStatus status) {
        this.id = id;
        this.deviceName = deviceName;
        this.location = location;
        this.deviceType = deviceType;
        this.lastSync = lastSync;
        this.batteryLevel = batteryLevel;
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDeviceName() { return deviceName; }
    public void setDeviceName(String deviceName) { this.deviceName = deviceName; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public DeviceType getDeviceType() { return deviceType; }
    public void setDeviceType(DeviceType deviceType) { this.deviceType = deviceType; }

    public LocalDateTime getLastSync() { return lastSync; }
    public void setLastSync(LocalDateTime lastSync) { this.lastSync = lastSync; }

    public Integer getBatteryLevel() { return batteryLevel; }
    public void setBatteryLevel(Integer batteryLevel) { this.batteryLevel = batteryLevel; }

    public DeviceStatus getStatus() { return status; }
    public void setStatus(DeviceStatus status) { this.status = status; }

    public static BiometricDeviceBuilder builder() { return new BiometricDeviceBuilder(); }

    public static class BiometricDeviceBuilder {
        private Long id;
        private String deviceName;
        private String location;
        private DeviceType deviceType;
        private LocalDateTime lastSync;
        private Integer batteryLevel;
        private DeviceStatus status;

        public BiometricDeviceBuilder id(Long id) { this.id = id; return this; }
        public BiometricDeviceBuilder deviceName(String name) { this.deviceName = name; return this; }
        public BiometricDeviceBuilder location(String loc) { this.location = loc; return this; }
        public BiometricDeviceBuilder deviceType(DeviceType type) { this.deviceType = type; return this; }
        public BiometricDeviceBuilder lastSync(LocalDateTime time) { this.lastSync = time; return this; }
        public BiometricDeviceBuilder batteryLevel(Integer level) { this.batteryLevel = level; return this; }
        public BiometricDeviceBuilder status(DeviceStatus status) { this.status = status; return this; }

        public BiometricDevice build() {
            return new BiometricDevice(id, deviceName, location, deviceType, lastSync, batteryLevel, status);
        }
    }
}
