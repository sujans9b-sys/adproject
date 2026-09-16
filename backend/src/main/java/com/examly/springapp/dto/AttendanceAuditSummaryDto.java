package com.examly.springapp.dto;

public class AttendanceAuditSummaryDto {
    private Long id;
    private String name;
    private String email;
    private String role;
    private String gradeBand;
    private String subject;
    private Long totalDays;
    private Long presentDays;
    private Long absentDays;
    private Double attendancePercentage;
    private Boolean isShortage;

    public AttendanceAuditSummaryDto() {}

    public AttendanceAuditSummaryDto(Long id, String name, String email, String role, String gradeBand, String subject, Long totalDays, Long presentDays, Long absentDays, Double attendancePercentage, Boolean isShortage) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.gradeBand = gradeBand;
        this.subject = subject;
        this.totalDays = totalDays;
        this.presentDays = presentDays;
        this.absentDays = absentDays;
        this.attendancePercentage = attendancePercentage;
        this.isShortage = isShortage;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getGradeBand() { return gradeBand; }
    public void setGradeBand(String gradeBand) { this.gradeBand = gradeBand; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public Long getTotalDays() { return totalDays; }
    public void setTotalDays(Long totalDays) { this.totalDays = totalDays; }

    public Long getPresentDays() { return presentDays; }
    public void setPresentDays(Long presentDays) { this.presentDays = presentDays; }

    public Long getAbsentDays() { return absentDays; }
    public void setAbsentDays(Long absentDays) { this.absentDays = absentDays; }

    public Double getAttendancePercentage() { return attendancePercentage; }
    public void setAttendancePercentage(Double attendancePercentage) { this.attendancePercentage = attendancePercentage; }

    public Boolean getIsShortage() { return isShortage; }
    public void setIsShortage(Boolean shortage) { isShortage = shortage; }
}
