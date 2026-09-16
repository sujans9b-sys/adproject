package com.examly.springapp.controller;

import com.examly.springapp.model.ExamResult;
import com.examly.springapp.service.ExamResultService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/results")
@Tag(name = "Examination & Results", description = "APIs for exam marks recording, attendance-linked exam eligibility, and readiness scores")
public class ResultController {

    private final ExamResultService examResultService;

    public ResultController(ExamResultService examResultService) {
        this.examResultService = examResultService;
    }

    @PostMapping
    @Operation(summary = "Record exam marks for a student", description = "Submits exam scores for an academic term or test.")
    public ResponseEntity<ExamResult> recordResult(@RequestBody ExamResult result) {
        ExamResult saved = examResultService.recordResult(result);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @GetMapping("/student/{studentId}")
    @Operation(summary = "Get exam results history for a student")
    public ResponseEntity<List<ExamResult>> getStudentResults(@PathVariable Long studentId) {
        List<ExamResult> results = examResultService.getStudentResults(studentId);
        return ResponseEntity.ok(results);
    }

    @GetMapping("/student/{studentId}/exam-eligibility")
    @Operation(summary = "Check exam eligibility and readiness composite score", description = "Verifies 75% statutory minimum attendance requirement for public exam entry.")
    public ResponseEntity<Map<String, Object>> checkExamEligibility(@PathVariable Long studentId) {
        Map<String, Object> status = examResultService.checkExamEligibilityAndReadiness(studentId);
        return ResponseEntity.ok(status);
    }
}
