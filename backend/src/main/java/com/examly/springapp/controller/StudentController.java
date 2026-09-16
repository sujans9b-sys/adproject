package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Student Management", description = "APIs for student roster management, biometric/RFID onboarding, and parent linking")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    @Operation(summary = "Get list of all registered students", description = "Retrieves all students across all grade bands.")
    public ResponseEntity<List<User>> getAllStudents() {
        List<User> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student details by ID", description = "Fetches complete profile of a student by unique ID.")
    public ResponseEntity<User> getStudentById(@PathVariable @Parameter(description = "Student unique ID") Long id) {
        User student = studentService.getStudentById(id);
        return ResponseEntity.ok(student);
    }

    @GetMapping("/class/{classSection}")
    @Operation(summary = "Get student roster by class section", description = "Returns student roster for a specified grade section (e.g. 10-A).")
    public ResponseEntity<List<User>> getStudentsByClassSection(@PathVariable String classSection) {
        List<User> students = studentService.getStudentsByClassSection(classSection);
        return ResponseEntity.ok(students);
    }

    @PutMapping("/{id}/link-hardware")
    @Operation(summary = "Link biometric hardware or RFID card to student", description = "Assigns biometric device ID or RFID card serial number to a student account.")
    public ResponseEntity<User> linkHardware(
            @PathVariable Long id,
            @RequestParam(required = false) String biometricDeviceId,
            @RequestParam(required = false) String rfidCardId) {
        User updatedStudent = studentService.linkBiometricAndRfid(id, biometricDeviceId, rfidCardId);
        return ResponseEntity.ok(updatedStudent);
    }
}
