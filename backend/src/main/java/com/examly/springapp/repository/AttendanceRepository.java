package com.examly.springapp.repository;

import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentId(Long studentId);
    List<Attendance> findByDate(LocalDate date);
    Optional<Attendance> findByStudentAndDate(User student, LocalDate date);
    
    @Query("SELECT a FROM Attendance a WHERE a.student.gradeBand = :classSection AND a.date = :date")
    List<Attendance> findByClassSectionAndDate(@Param("classSection") String classSection, @Param("date") LocalDate date);

    @Query("SELECT a.student, COUNT(a) AS totalDays, " +
           "SUM(CASE WHEN a.status = 'PRESENT' OR a.status = 'EXCUSED' THEN 1 ELSE 0 END) AS presentDays " +
           "FROM Attendance a GROUP BY a.student")
    List<Object[]> getAttendanceSummaries();
}
