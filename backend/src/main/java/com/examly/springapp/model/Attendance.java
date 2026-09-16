package com.examly.springapp.model;

import com.examly.springapp.enums.AttendanceStatus;
import com.examly.springapp.enums.CapturedBy;
import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "attendance")
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @Column(name = "attendance_date", nullable = false)
    private LocalDate date;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AttendanceStatus status;

    @Enumerated(EnumType.STRING)
    @Column(name = "captured_by", nullable = false)
    private CapturedBy capturedBy;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "recorded_by")
    private User recordedBy;

    @Column(name = "modification_reason")
    private String modificationReason;

    @Column(name = "modified_at")
    private LocalDateTime modifiedAt;

    public Attendance() {}

    public Attendance(Long id, User student, LocalDate date, AttendanceStatus status, CapturedBy capturedBy, User recordedBy, String modificationReason, LocalDateTime modifiedAt) {
        this.id = id;
        this.student = student;
        this.date = date;
        this.status = status;
        this.capturedBy = capturedBy;
        this.recordedBy = recordedBy;
        this.modificationReason = modificationReason;
        this.modifiedAt = modifiedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getStudent() { return student; }
    public void setStudent(User student) { this.student = student; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public AttendanceStatus getStatus() { return status; }
    public void setStatus(AttendanceStatus status) { this.status = status; }

    public CapturedBy getCapturedBy() { return capturedBy; }
    public void setCapturedBy(CapturedBy capturedBy) { this.capturedBy = capturedBy; }

    public User getRecordedBy() { return recordedBy; }
    public void setRecordedBy(User recordedBy) { this.recordedBy = recordedBy; }

    public String getModificationReason() { return modificationReason; }
    public void setModificationReason(String modificationReason) { this.modificationReason = modificationReason; }

    public LocalDateTime getModifiedAt() { return modifiedAt; }
    public void setModifiedAt(LocalDateTime modifiedAt) { this.modifiedAt = modifiedAt; }

    public static AttendanceBuilder builder() { return new AttendanceBuilder(); }

    public static class AttendanceBuilder {
        private Long id;
        private User student;
        private LocalDate date;
        private AttendanceStatus status;
        private CapturedBy capturedBy;
        private User recordedBy;
        private String modificationReason;
        private LocalDateTime modifiedAt;

        public AttendanceBuilder id(Long id) { this.id = id; return this; }
        public AttendanceBuilder student(User student) { this.student = student; return this; }
        public AttendanceBuilder date(LocalDate date) { this.date = date; return this; }
        public AttendanceBuilder status(AttendanceStatus status) { this.status = status; return this; }
        public AttendanceBuilder capturedBy(CapturedBy capturedBy) { this.capturedBy = capturedBy; return this; }
        public AttendanceBuilder recordedBy(User recordedBy) { this.recordedBy = recordedBy; return this; }
        public AttendanceBuilder modificationReason(String reason) { this.modificationReason = reason; return this; }
        public AttendanceBuilder modifiedAt(LocalDateTime modifiedAt) { this.modifiedAt = modifiedAt; return this; }

        public Attendance build() {
            return new Attendance(id, student, date, status, capturedBy, recordedBy, modificationReason, modifiedAt);
        }
    }
}
