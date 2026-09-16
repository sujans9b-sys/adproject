package com.examly.springapp.model;

import com.examly.springapp.enums.LeaveStatus;
import com.examly.springapp.enums.LeaveType;
import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "leave_applications")
public class LeaveApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "teacher_id", nullable = false)
    private User teacher;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LeaveType leaveType;

    @Column(nullable = false)
    private LocalDate fromDate;

    @Column(nullable = false)
    private LocalDate toDate;

    @Column(nullable = false)
    private String reason;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LeaveStatus status = LeaveStatus.PENDING;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "approved_by")
    private User approvedBy;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "substitute_teacher_id")
    private User substituteTeacher;

    public LeaveApplication() {}

    public LeaveApplication(Long id, User teacher, LeaveType leaveType, LocalDate fromDate, LocalDate toDate, String reason, LeaveStatus status, User approvedBy, User substituteTeacher) {
        this.id = id;
        this.teacher = teacher;
        this.leaveType = leaveType;
        this.fromDate = fromDate;
        this.toDate = toDate;
        this.reason = reason;
        this.status = status != null ? status : LeaveStatus.PENDING;
        this.approvedBy = approvedBy;
        this.substituteTeacher = substituteTeacher;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getTeacher() { return teacher; }
    public void setTeacher(User teacher) { this.teacher = teacher; }

    public LeaveType getLeaveType() { return leaveType; }
    public void setLeaveType(LeaveType leaveType) { this.leaveType = leaveType; }

    public LocalDate getFromDate() { return fromDate; }
    public void setFromDate(LocalDate fromDate) { this.fromDate = fromDate; }

    public LocalDate getToDate() { return toDate; }
    public void setToDate(LocalDate toDate) { this.toDate = toDate; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public LeaveStatus getStatus() { return status; }
    public void setStatus(LeaveStatus status) { this.status = status; }

    public User getApprovedBy() { return approvedBy; }
    public void setApprovedBy(User approvedBy) { this.approvedBy = approvedBy; }

    public User getSubstituteTeacher() { return substituteTeacher; }
    public void setSubstituteTeacher(User substituteTeacher) { this.substituteTeacher = substituteTeacher; }

    public static LeaveApplicationBuilder builder() { return new LeaveApplicationBuilder(); }

    public static class LeaveApplicationBuilder {
        private Long id;
        private User teacher;
        private LeaveType leaveType;
        private LocalDate fromDate;
        private LocalDate toDate;
        private String reason;
        private LeaveStatus status = LeaveStatus.PENDING;
        private User approvedBy;
        private User substituteTeacher;

        public LeaveApplicationBuilder id(Long id) { this.id = id; return this; }
        public LeaveApplicationBuilder teacher(User teacher) { this.teacher = teacher; return this; }
        public LeaveApplicationBuilder leaveType(LeaveType leaveType) { this.leaveType = leaveType; return this; }
        public LeaveApplicationBuilder fromDate(LocalDate fromDate) { this.fromDate = fromDate; return this; }
        public LeaveApplicationBuilder toDate(LocalDate toDate) { this.toDate = toDate; return this; }
        public LeaveApplicationBuilder reason(String reason) { this.reason = reason; return this; }
        public LeaveApplicationBuilder status(LeaveStatus status) { this.status = status; return this; }
        public LeaveApplicationBuilder approvedBy(User approvedBy) { this.approvedBy = approvedBy; return this; }
        public LeaveApplicationBuilder substituteTeacher(User sub) { this.substituteTeacher = sub; return this; }

        public LeaveApplication build() {
            return new LeaveApplication(id, teacher, leaveType, fromDate, toDate, reason, status, approvedBy, substituteTeacher);
        }
    }
}
