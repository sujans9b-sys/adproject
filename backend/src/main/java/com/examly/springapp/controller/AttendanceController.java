package com.examly.springapp.controller;

import com.examly.springapp.dto.AttendanceOverrideDto;
import com.examly.springapp.dto.AttendanceRecordDto;
import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.User;
import com.examly.springapp.service.AttendanceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@Tag(name = "Attendance Management", description = "Endpoints for class attendance submission, manual override, and threshold reports")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PostMapping
    @Operation(summary = "Submit bulk attendance records for a class session")
    public ResponseEntity<List<Attendance>> submitAttendance(@Valid @RequestBody List<AttendanceRecordDto> records) {
        List<Attendance> saved = attendanceService.submitBatchAttendance(records);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping("/{id}/override")
    @Operation(summary = "Manually override student attendance with mandatory modification reason")
    public ResponseEntity<Attendance> overrideAttendance(
            @PathVariable Long id,
            @Valid @RequestBody AttendanceOverrideDto dto) {
        Attendance updated = attendanceService.overrideAttendance(id, dto);
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/all")
    @Operation(summary = "Get all historical attendance logs across all students and teachers")
    public ResponseEntity<List<Attendance>> getAllAttendanceLogs() {
        List<Attendance> list = attendanceService.getAllAttendanceLogs();
        return ResponseEntity.ok(list);
    }

    @GetMapping("/student/{studentId}")
    @Operation(summary = "Get complete historical attendance record for a student")
    public ResponseEntity<List<Attendance>> getStudentHistory(@PathVariable Long studentId) {
        List<Attendance> history = attendanceService.getStudentAttendanceHistory(studentId);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/class/{classSection}/date/{date}")
    @Operation(summary = "Get daily class attendance for a specific date")
    public ResponseEntity<List<Attendance>> getClassAttendanceByDate(
            @PathVariable String classSection,
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<Attendance> list = attendanceService.getClassAttendanceByDate(classSection, date);
        return ResponseEntity.ok(list);
    }

    @GetMapping("/below75")
    @Operation(summary = "List all students currently breaching the 75% minimum attendance threshold")
    public ResponseEntity<List<User>> getBelow75() {
        List<User> students = attendanceService.getStudentsBelow75Percent();
        return ResponseEntity.ok(students);
    }

    @GetMapping("/audit-shortage")
    @Operation(summary = "Get full institutional attendance audit and statutory 75% shortage report for students and teachers")
    public ResponseEntity<List<com.examly.springapp.dto.AttendanceAuditSummaryDto>> getAuditShortageReport() {
        List<com.examly.springapp.dto.AttendanceAuditSummaryDto> list = attendanceService.getAttendanceAuditReport();
        return ResponseEntity.ok(list);
    }
}
