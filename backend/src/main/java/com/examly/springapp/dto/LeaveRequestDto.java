package com.examly.springapp.dto;

import com.examly.springapp.enums.LeaveType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public class LeaveRequestDto {

    private Long teacherId;

    @NotNull(message = "Leave type is required")
    private LeaveType leaveType;

    @NotNull(message = "From date is required")
    private LocalDate fromDate;

    @NotNull(message = "To date is required")
    private LocalDate toDate;

    @NotBlank(message = "Reason is required")
    private String reason;

    private Long substituteTeacherId;

    public LeaveRequestDto() {}

    public LeaveRequestDto(Long teacherId, LeaveType leaveType, LocalDate fromDate, LocalDate toDate, String reason, Long substituteTeacherId) {
        this.teacherId = teacherId;
        this.leaveType = leaveType;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.reason = reason;
        this.substituteTeacherId = substituteTeacherId;
    }

    public Long getTeacherId() { return teacherId; }
    public void setTeacherId(Long teacherId) { this.teacherId = teacherId; }

    public LeaveType getLeaveType() { return leaveType; }
    public void setLeaveType(LeaveType leaveType) { this.leaveType = leaveType; }

    public LocalDate getFromDate() { return fromDate; }
    public void setFromDate(LocalDate fromDate) { this.fromDate = fromDate; }

    public LocalDate getToDate() { return toDate; }
    public void setToDate(LocalDate toDate) { this.toDate = toDate; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public Long getSubstituteTeacherId() { return substituteTeacherId; }
    public void setSubstituteTeacherId(Long substituteTeacherId) { this.substituteTeacherId = substituteTeacherId; }
}
