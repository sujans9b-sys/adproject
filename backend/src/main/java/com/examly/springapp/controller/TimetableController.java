package com.examly.springapp.controller;

import com.examly.springapp.dto.TimetableSlotDto;
import com.examly.springapp.model.Timetable;
import com.examly.springapp.service.TimetableService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/timetable")
@Tag(name = "Timetable Management", description = "Endpoints for timetable slots, clash detection, and schedule generation")
public class TimetableController {

    private final TimetableService timetableService;

    public TimetableController(TimetableService timetableService) {
        this.timetableService = timetableService;
    }

    @PostMapping("/slot")
    @Operation(summary = "Add a single timetable slot with mandatory teacher clash detection")
    public ResponseEntity<Timetable> addSlot(@Valid @RequestBody TimetableSlotDto dto) {
        Timetable slot = timetableService.addSlot(dto);
        return new ResponseEntity<>(slot, HttpStatus.CREATED);
    }

    @PostMapping("/generate")
    @Operation(summary = "Trigger automated conflict-free timetable generation for Grades 1-A to 10-A")
    public ResponseEntity<String> generateSchedule() {
        String result = timetableService.generateAutomatedSchedule();
        return ResponseEntity.ok(result);
    }

    @PostMapping("/reset")
    @Operation(summary = "Reset timetable by deleting all master period slots")
    public ResponseEntity<String> resetSchedulePost() {
        String result = timetableService.resetTimetable();
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/reset")
    @Operation(summary = "Reset timetable by deleting all master period slots")
    public ResponseEntity<String> resetScheduleDelete() {
        String result = timetableService.resetTimetable();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/class/{classSection}")
    @Operation(summary = "Get complete timetable grid for a specific class section")
    public ResponseEntity<List<Timetable>> getClassTimetable(@PathVariable String classSection) {
        List<Timetable> list = timetableService.getClassTimetable(classSection);
        return ResponseEntity.ok(list);
    }

    @GetMapping("/teacher/{teacherId}")
    @Operation(summary = "Get personal timetable grid for a specific teacher")
    public ResponseEntity<List<Timetable>> getTeacherTimetable(@PathVariable Long teacherId) {
        List<Timetable> list = timetableService.getTeacherTimetable(teacherId);
        return ResponseEntity.ok(list);
    }

    @GetMapping("/all")
    @Operation(summary = "Get all master timetable slots across all classes")
    public ResponseEntity<List<Timetable>> getAllSlots() {
        List<Timetable> list = timetableService.getAllSlots();
        return ResponseEntity.ok(list);
    }

    @GetMapping("/clashes")
    @Operation(summary = "Detect and list all conflicting timetable slots")
    public ResponseEntity<List<Timetable>> getClashes() {
        List<Timetable> clashes = timetableService.getAllClashes();
        return ResponseEntity.ok(clashes);
    }
}
