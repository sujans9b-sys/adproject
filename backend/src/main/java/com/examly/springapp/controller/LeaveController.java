package com.examly.springapp.controller;

import com.examly.springapp.dto.LeaveRequestDto;
import com.examly.springapp.model.LeaveApplication;
import com.examly.springapp.model.User;
import com.examly.springapp.service.LeaveService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leave")
@Tag(name = "Leave Management", description = "Endpoints for staff leave application, principal approval, and substitute teacher recommendations")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {
        this.leaveService = leaveService;
    }

    @PostMapping
    @Operation(summary = "Submit a staff leave application")
    public ResponseEntity<LeaveApplication> applyLeave(
            @Valid @RequestBody LeaveRequestDto dto,
            Authentication authentication) {
        String teacherEmail = (authentication != null && authentication.getName() != null) ? authentication.getName() : "teacher@school.com";
        LeaveApplication application = leaveService.applyLeave(dto, teacherEmail);
        return new ResponseEntity<>(application, HttpStatus.CREATED);
    }

    @GetMapping("/pending")
    @Operation(summary = "Get list of pending leave applications requiring approval")
    public ResponseEntity<List<LeaveApplication>> getPendingLeaves() {
        List<LeaveApplication> list = leaveService.getPendingLeaves();
        return ResponseEntity.ok(list);
    }

    @PutMapping("/{id}/approve")
    @Operation(summary = "Approve leave application and assign substitute teacher")
    public ResponseEntity<LeaveApplication> approveLeave(
            @PathVariable Long id,
            @RequestParam(required = false) Long substituteTeacherId,
            Authentication authentication) {
        String approverEmail = (authentication != null && authentication.getName() != null) ? authentication.getName() : "principal@school.com";
        LeaveApplication approved = leaveService.approveLeave(id, approverEmail, substituteTeacherId);
        return ResponseEntity.ok(approved);
    }

    @PutMapping("/{id}/reject")
    @Operation(summary = "Reject leave application with documented reason")
    public ResponseEntity<LeaveApplication> rejectLeave(
            @PathVariable Long id,
            Authentication authentication) {
        String approverEmail = (authentication != null && authentication.getName() != null) ? authentication.getName() : "principal@school.com";
        LeaveApplication rejected = leaveService.rejectLeave(id, approverEmail);
        return ResponseEntity.ok(rejected);
    }

    @GetMapping("/{id}/suggest-substitutes")
    @Operation(summary = "Auto-suggest available teachers with free periods matching the absent teacher's schedule")
    public ResponseEntity<List<User>> suggestSubstitutes(@PathVariable Long id) {
        List<User> suggestions = leaveService.suggestSubstitutes(id);
        return ResponseEntity.ok(suggestions);
    }

    @GetMapping("/history/{teacherId}")
    @Operation(summary = "Get complete leave history for a specific teacher")
    public ResponseEntity<List<LeaveApplication>> getTeacherLeaveHistory(@PathVariable Long teacherId) {
        List<LeaveApplication> history = leaveService.getTeacherLeaveHistory(teacherId);
        return ResponseEntity.ok(history);
    }

    @GetMapping("/all")
    @Operation(summary = "Get all leave applications for administrative audit")
    public ResponseEntity<List<LeaveApplication>> getAllLeaves() {
        List<LeaveApplication> all = leaveService.getAllLeaves();
        return ResponseEntity.ok(all);
    }
}
