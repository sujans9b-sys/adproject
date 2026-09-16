package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.service.TeacherService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/teachers")
@Tag(name = "Teacher Management", description = "APIs for teaching staff directory, workload equity, and punctuality analytics")
public class TeacherController {

    private final TeacherService teacherService;

    public TeacherController(TeacherService teacherService) {
        this.teacherService = teacherService;
    }

    @GetMapping
    @Operation(summary = "Get list of all teaching staff", description = "Retrieves all teachers and class teachers.")
    public ResponseEntity<List<User>> getAllTeachers() {
        List<User> teachers = teacherService.getAllTeachers();
        return ResponseEntity.ok(teachers);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get teacher profile by ID")
    public ResponseEntity<User> getTeacherById(@PathVariable Long id) {
        User teacher = teacherService.getTeacherById(id);
        return ResponseEntity.ok(teacher);
    }

    @GetMapping("/{id}/workload")
    @Operation(summary = "Get teacher workload and punctuality metrics", description = "Returns assigned periods count, period completion rate, and biometric punctuality score.")
    public ResponseEntity<Map<String, Object>> getTeacherWorkload(@PathVariable Long id) {
        Map<String, Object> metrics = teacherService.getTeacherWorkloadAndPunctuality(id);
        return ResponseEntity.ok(metrics);
    }
}
