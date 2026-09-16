package com.examly.springapp.repository;

import com.examly.springapp.model.Holiday;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface HolidayRepository extends JpaRepository<Holiday, Long> {
    List<Holiday> findByHolidayDateBetween(LocalDate startDate, LocalDate endDate);
    boolean existsByHolidayDate(LocalDate holidayDate);
}
