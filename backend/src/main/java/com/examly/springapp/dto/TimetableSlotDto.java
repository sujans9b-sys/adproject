package com.examly.springapp.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class TimetableSlotDto {

    @NotBlank(message = "Class section is required")
    private String classSection;

    @NotBlank(message = "Day is required")
    private String day;

    @NotNull(message = "Period is required")
    @Min(value = 1, message = "Period must be between 1 and 8")
    @Max(value = 8, message = "Period must be between 1 and 8")
    private Integer period;

    @NotBlank(message = "Subject is required")
    private String subject;

    @NotNull(message = "Teacher ID is required")
    private Long teacherId;

    private String roomId;
    private LocalDate effectiveFrom;

    public TimetableSlotDto() {}

    public TimetableSlotDto(String classSection, String day, Integer period, String subject, Long teacherId, String roomId, LocalDate effectiveFrom) {
        this.classSection = classSection;
        this.day = day;
        this.period = period;
        this.subject = subject;
        this.teacherId = teacherId;
        this.roomId = roomId;
        this.effectiveFrom = effectiveFrom;
    }

    public String getClassSection() { return classSection; }
    public void setClassSection(String classSection) { this.classSection = classSection; }

    public String getDay() { return day; }
    public void setDay(String day) { this.day = day; }

    public Integer getPeriod() { return period; }
    public void setPeriod(Integer period) { this.period = period; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public Long getTeacherId() { return teacherId; }
    public void setTeacherId(Long teacherId) { this.teacherId = teacherId; }

    public String getRoomId() { return roomId; }
    public void setRoomId(String roomId) { this.roomId = roomId; }

    public LocalDate getEffectiveFrom() { return effectiveFrom; }
    public void setEffectiveFrom(LocalDate effectiveFrom) { this.effectiveFrom = effectiveFrom; }
}
