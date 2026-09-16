package com.examly.springapp.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "exam_results")
public class ExamResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @Column(name = "subject_name", nullable = false)
    private String subjectName;

    @Column(name = "exam_name", nullable = false)
    private String examName;

    @Column(name = "marks_obtained", nullable = false)
    private Double marksObtained;

    @Column(name = "total_marks", nullable = false)
    private Double totalMarks;

    @Column(name = "exam_date")
    private LocalDate examDate;

    public ExamResult() {}

    public ExamResult(Long id, User student, String subjectName, String examName, Double marksObtained, Double totalMarks, LocalDate examDate) {
        this.id = id;
        this.student = student;
        this.subjectName = subjectName;
        this.examName = examName;
        this.marksObtained = marksObtained;
        this.totalMarks = totalMarks;
        this.examDate = examDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getStudent() { return student; }
    public void setStudent(User student) { this.student = student; }

    public String getSubjectName() { return subjectName; }
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }

    public String getExamName() { return examName; }
    public void setExamName(String examName) { this.examName = examName; }

    public Double getMarksObtained() { return marksObtained; }
    public void setMarksObtained(Double marksObtained) { this.marksObtained = marksObtained; }

    public Double getTotalMarks() { return totalMarks; }
    public void setTotalMarks(Double totalMarks) { this.totalMarks = totalMarks; }

    public LocalDate getExamDate() { return examDate; }
    public void setExamDate(LocalDate examDate) { this.examDate = examDate; }

    public static ExamResultBuilder builder() { return new ExamResultBuilder(); }

    public static class ExamResultBuilder {
        private Long id;
        private User student;
        private String subjectName;
        private String examName;
        private Double marksObtained;
        private Double totalMarks;
        private LocalDate examDate;

        public ExamResultBuilder id(Long id) { this.id = id; return this; }
        public ExamResultBuilder student(User student) { this.student = student; return this; }
        public ExamResultBuilder subjectName(String name) { this.subjectName = name; return this; }
        public ExamResultBuilder examName(String name) { this.examName = name; return this; }
        public ExamResultBuilder marksObtained(Double marks) { this.marksObtained = marks; return this; }
        public ExamResultBuilder totalMarks(Double total) { this.totalMarks = total; return this; }
        public ExamResultBuilder examDate(LocalDate date) { this.examDate = date; return this; }

        public ExamResult build() {
            return new ExamResult(id, student, subjectName, examName, marksObtained, totalMarks, examDate);
        }
    }
}
