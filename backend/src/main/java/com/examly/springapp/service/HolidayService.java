package com.examly.springapp.service;

import com.examly.springapp.model.Holiday;
import com.examly.springapp.repository.HolidayRepository;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;

@Service
public class HolidayService {

    private final HolidayRepository holidayRepository;

    public HolidayService(HolidayRepository holidayRepository) {
        this.holidayRepository = holidayRepository;
    }

    public List<Holiday> getAllHolidays() {
        return holidayRepository.findAll();
    }

    public Holiday addHoliday(Holiday holiday) {
        if (holiday.getHolidayDate() == null) {
            throw new IllegalArgumentException("Holiday date is required.");
        }
        return holidayRepository.save(holiday);
    }

    public long calculateWorkingDays(LocalDate startDate, LocalDate endDate) {
        if (startDate == null || endDate == null || startDate.isAfter(endDate)) {
            return 0;
        }

        List<Holiday> holidays = holidayRepository.findByHolidayDateBetween(startDate, endDate);
        long workingDays = 0;
        LocalDate current = startDate;

        while (!current.isAfter(endDate)) {
            DayOfWeek day = current.getDayOfWeek();
            boolean isWeekend = (day == DayOfWeek.SUNDAY);
            final LocalDate checkDate = current;
            boolean isHoliday = holidays.stream().anyMatch(h -> h.getHolidayDate().equals(checkDate));

            if (!isWeekend && !isHoliday) {
                workingDays++;
            }
            current = current.plusDays(1);
        }

        return workingDays;
    }
}
