package com.examly.springapp.repository;

import com.examly.springapp.model.Timetable;
import com.examly.springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface TimetableRepository extends JpaRepository<Timetable, Long> {

    List<Timetable> findByClassSection(String classSection);

    List<Timetable> findByClassSectionIgnoreCase(String classSection);

    @Query("SELECT t FROM Timetable t WHERE LOWER(t.classSection) = LOWER(:cs) OR LOWER(t.classSection) = LOWER(REPLACE(:cs, 'Class ', '')) OR LOWER(t.classSection) = LOWER(CONCAT(:cs, '-A')) OR LOWER(:cs) LIKE LOWER(CONCAT('%', t.classSection, '%'))")
    List<Timetable> findByClassSectionFlexible(@Param("cs") String cs);

    List<Timetable> findByTeacherId(Long teacherId);

    List<Timetable> findByTeacherAndDay(User teacher, String day);
    
    @Query("SELECT t FROM Timetable t WHERE t.teacher.id = :teacherId AND t.day = :day AND t.period = :period AND t.isActive = true")
    List<Timetable> findTeacherClashes(@Param("teacherId") Long teacherId, @Param("day") String day, @Param("period") Integer period);

    @Query("SELECT t FROM Timetable t WHERE t.day = :day AND t.period = :period AND t.isActive = true")
    List<Timetable> findByDayAndPeriod(@Param("day") String day, @Param("period") Integer period);
}
