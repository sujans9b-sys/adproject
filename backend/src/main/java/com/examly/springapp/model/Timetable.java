package com.examly.springapp.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "timetable", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"teacher_id", "day", "period", "effective_from"})
})
public class Timetable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "class_section", nullable = false)
    private String classSection;

    @Column(name = "day", nullable = false)
    private String day; // MON, TUE, WED, THU, FRI, SAT

    @Column(name = "period", nullable = false)
    private Integer period; // 1-8

    @Column(nullable = false)
    private String subject;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "teacher_id", nullable = false)
    private User teacher;

    @Column(name = "room_id")
    private String roomId;

    @Column(name = "effective_from")
    private LocalDate effectiveFrom;

    @Column(name = "is_active")
    private Boolean isActive = true;

    public Timetable() {}

    public Timetable(Long id, String classSection, String day, Integer period, String subject, User teacher, String roomId, LocalDate effectiveFrom, Boolean isActive) {
        this.id = id;
        this.classSection = classSection;
        this.day = day;
        this.period = period;
        this.subject = subject;
        this.teacher = teacher;
        this.roomId = roomId;
        this.effectiveFrom = effectiveFrom;
        this.isActive = isActive != null ? isActive : true;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getClassSection() { return classSection; }
    public void setClassSection(String classSection) { this.classSection = classSection; }

    public String getDay() { return day; }
    public void setDay(String day) { this.day = day; }

    public Integer getPeriod() { return period; }
    public void setPeriod(Integer period) { this.period = period; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public User getTeacher() { return teacher; }
    public void setTeacher(User teacher) { this.teacher = teacher; }

    public String getRoomId() { return roomId; }
    public void setRoomId(String roomId) { this.roomId = roomId; }

    public LocalDate getEffectiveFrom() { return effectiveFrom; }
    public void setEffectiveFrom(LocalDate effectiveFrom) { this.effectiveFrom = effectiveFrom; }

    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }

    public static TimetableBuilder builder() { return new TimetableBuilder(); }

    public static class TimetableBuilder {
        private Long id;
        private String classSection;
        private String day;
        private Integer period;
        private String subject;
        private User teacher;
        private String roomId;
        private LocalDate effectiveFrom;
        private Boolean isActive = true;

        public TimetableBuilder id(Long id) { this.id = id; return this; }
        public TimetableBuilder classSection(String classSection) { this.classSection = classSection; return this; }
        public TimetableBuilder day(String day) { this.day = day; return this; }
        public TimetableBuilder period(Integer period) { this.period = period; return this; }
        public TimetableBuilder subject(String subject) { this.subject = subject; return this; }
        public TimetableBuilder teacher(User teacher) { this.teacher = teacher; return this; }
        public TimetableBuilder roomId(String roomId) { this.roomId = roomId; return this; }
        public TimetableBuilder effectiveFrom(LocalDate date) { this.effectiveFrom = date; return this; }
        public TimetableBuilder isActive(Boolean isActive) { this.isActive = isActive; return this; }

        public Timetable build() {
            return new Timetable(id, classSection, day, period, subject, teacher, roomId, effectiveFrom, isActive);
        }
    }
}
