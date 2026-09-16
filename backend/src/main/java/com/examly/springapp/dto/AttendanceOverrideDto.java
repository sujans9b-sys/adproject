package com.examly.springapp.dto;

import com.examly.springapp.enums.AttendanceStatus;
import jakarta.validation.constraints.NotNull;

public class AttendanceOverrideDto {

    @NotNull(message = "Status is required")
    private AttendanceStatus status;

    private String modificationReason;

    public AttendanceOverrideDto() {}

    public AttendanceOverrideDto(AttendanceStatus status, String modificationReason) {
        this.status = status;
        this.modificationReason = modificationReason;
    }

    public AttendanceStatus getStatus() { return status; }
    public void setStatus(AttendanceStatus status) { this.status = status; }

    public String getModificationReason() { return modificationReason; }
    public void setModificationReason(String modificationReason) { this.modificationReason = modificationReason; }
}
