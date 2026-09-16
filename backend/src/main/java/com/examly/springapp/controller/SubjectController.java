package com.examly.springapp.controller;

import com.examly.springapp.model.Subject;
import com.examly.springapp.service.SubjectService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/subjects")
@Tag(name = "Subject Management", description = "APIs for subject catalog, subject codes, and periods-per-week configuration")
public class SubjectController {

    private final SubjectService subjectService;

    public SubjectController(SubjectService subjectService) {
        this.subjectService = subjectService;
    }

    @PostMapping
    @Operation(summary = "Create a new academic subject", description = "Adds a subject to the catalog with assigned code and default periods per week.")
    public ResponseEntity<Subject> createSubject(@RequestBody Subject subject) {
        Subject created = subjectService.createSubject(subject);
        return new ResponseEntity<>(created, HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Get list of all academic subjects")
    public ResponseEntity<List<Subject>> getAllSubjects() {
        List<Subject> subjects = subjectService.getAllSubjects();
        return ResponseEntity.ok(subjects);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get subject details by ID")
    public ResponseEntity<Subject> getSubjectById(@PathVariable Long id) {
        Subject subject = subjectService.getSubjectById(id);
        return ResponseEntity.ok(subject);
    }

    @GetMapping("/grade/{gradeBand}")
    @Operation(summary = "Get subjects configured for a specific grade band")
    public ResponseEntity<List<Subject>> getSubjectsByGradeBand(@PathVariable String gradeBand) {
        List<Subject> subjects = subjectService.getSubjectsByGradeBand(gradeBand);
        return ResponseEntity.ok(subjects);
    }
}
