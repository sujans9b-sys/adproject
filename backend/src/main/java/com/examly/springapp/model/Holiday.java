package com.examly.springapp.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "holidays")
public class Holiday {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String holidayName;

    @Column(nullable = false)
    private LocalDate holidayDate;

    private String reason;

    private boolean isNationalHoliday;

    public Holiday() {}

    public Holiday(Long id, String holidayName, LocalDate holidayDate, String reason, boolean isNationalHoliday) {
        this.id = id;
        this.holidayName = holidayName;
        this.holidayDate = holidayDate;
        this.reason = reason;
        this.isNationalHoliday = isNationalHoliday;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getHolidayName() { return holidayName; }
    public void setHolidayName(String holidayName) { this.holidayName = holidayName; }

    public LocalDate getHolidayDate() { return holidayDate; }
    public void setHolidayDate(LocalDate holidayDate) { this.holidayDate = holidayDate; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public boolean isNationalHoliday() { return isNationalHoliday; }
    public void setNationalHoliday(boolean nationalHoliday) { isNationalHoliday = nationalHoliday; }

    public static HolidayBuilder builder() { return new HolidayBuilder(); }

    public static class HolidayBuilder {
        private Long id;
        private String holidayName;
        private LocalDate holidayDate;
        private String reason;
        private boolean isNationalHoliday;

        public HolidayBuilder id(Long id) { this.id = id; return this; }
        public HolidayBuilder holidayName(String holidayName) { this.holidayName = holidayName; return this; }
        public HolidayBuilder holidayDate(LocalDate holidayDate) { this.holidayDate = holidayDate; return this; }
        public HolidayBuilder reason(String reason) { this.reason = reason; return this; }
        public HolidayBuilder isNationalHoliday(boolean isNationalHoliday) { this.isNationalHoliday = isNationalHoliday; return this; }

        public Holiday build() {
            return new Holiday(id, holidayName, holidayDate, reason, isNationalHoliday);
        }
    }
}
