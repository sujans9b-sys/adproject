package com.examly.springapp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "subjects")
public class Subject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "subject_name", nullable = false)
    private String subjectName;

    @Column(name = "subject_code", nullable = false, unique = true)
    private String subjectCode;

    @Column(name = "periods_per_week")
    private Integer periodsPerWeek;

    @Column(name = "grade_band")
    private String gradeBand;

    public Subject() {}

    public Subject(Long id, String subjectName, String subjectCode, Integer periodsPerWeek, String gradeBand) {
        this.id = id;
        this.subjectName = subjectName;
        this.subjectCode = subjectCode;
        this.periodsPerWeek = periodsPerWeek;
        this.gradeBand = gradeBand;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSubjectName() { return subjectName; }
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }

    public String getSubjectCode() { return subjectCode; }
    public void setSubjectCode(String subjectCode) { this.subjectCode = subjectCode; }

    public Integer getPeriodsPerWeek() { return periodsPerWeek; }
    public void setPeriodsPerWeek(Integer periodsPerWeek) { this.periodsPerWeek = periodsPerWeek; }

    public String getGradeBand() { return gradeBand; }
    public void setGradeBand(String gradeBand) { this.gradeBand = gradeBand; }

    public static SubjectBuilder builder() { return new SubjectBuilder(); }

    public static class SubjectBuilder {
        private Long id;
        private String subjectName;
        private String subjectCode;
        private Integer periodsPerWeek;
        private String gradeBand;

        public SubjectBuilder id(Long id) { this.id = id; return this; }
        public SubjectBuilder subjectName(String name) { this.subjectName = name; return this; }
        public SubjectBuilder subjectCode(String code) { this.subjectCode = code; return this; }
        public SubjectBuilder periodsPerWeek(Integer count) { this.periodsPerWeek = count; return this; }
        public SubjectBuilder gradeBand(String grade) { this.gradeBand = grade; return this; }

        public Subject build() {
            return new Subject(id, subjectName, subjectCode, periodsPerWeek, gradeBand);
        }
    }
}
