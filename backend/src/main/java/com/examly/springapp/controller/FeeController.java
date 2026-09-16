package com.examly.springapp.controller;

import com.examly.springapp.model.FeeConcession;
import com.examly.springapp.service.FeeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fees")
@Tag(name = "Fee & Attendance Integration", description = "APIs for attendance-linked fee concessions, truancy fines, and transport fee adjustments")
public class FeeController {

    private final FeeService feeService;

    public FeeController(FeeService feeService) {
        this.feeService = feeService;
    }

    @PostMapping("/evaluate-concession")
    @Operation(summary = "Evaluate attendance-linked fee concession for a student", description = "Calculates scholarship discount or fine based on 75% attendance criterion.")
    public ResponseEntity<FeeConcession> evaluateConcession(
            @RequestParam Long studentId,
            @RequestParam Double baseFee) {
        FeeConcession concession = feeService.evaluateAttendanceLinkedConcession(studentId, baseFee);
        return ResponseEntity.ok(concession);
    }

    @GetMapping("/student/{studentId}")
    @Operation(summary = "Get fee concession and adjustment history for a student")
    public ResponseEntity<List<FeeConcession>> getStudentConcessions(@PathVariable Long studentId) {
        List<FeeConcession> concessions = feeService.getStudentConcessions(studentId);
        return ResponseEntity.ok(concessions);
    }
}
