package com.examly.springapp.dto;

import com.examly.springapp.enums.AttendanceStatus;
import com.examly.springapp.enums.CapturedBy;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class AttendanceRecordDto {

    @NotNull(message = "Student ID is required")
    private Long studentId;

    @NotNull(message = "Date is required")
    private LocalDate date;

    @NotNull(message = "Status is required")
    private AttendanceStatus status;

    private CapturedBy capturedBy;
    private Long recordedById;

    public AttendanceRecordDto() {}

    public AttendanceRecordDto(Long studentId, LocalDate date, AttendanceStatus status, CapturedBy capturedBy, Long recordedById) {
        this.studentId = studentId;
        this.date = date;
        this.status = status;
        this.capturedBy = capturedBy;
        this.recordedById = recordedById;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public AttendanceStatus getStatus() { return status; }
    public void setStatus(AttendanceStatus status) { this.status = status; }

    public CapturedBy getCapturedBy() { return capturedBy; }
    public void setCapturedBy(CapturedBy capturedBy) { this.capturedBy = capturedBy; }

    public Long getRecordedById() { return recordedById; }
    public void setRecordedById(Long recordedById) { this.recordedById = recordedById; }
}
