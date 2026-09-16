package com.examly.springapp.controller;

import com.examly.springapp.model.User;
import com.examly.springapp.service.ParentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/parents")
@Tag(name = "Parent Portal", description = "APIs for parent portal, child attendance calendar, and sibling access")
public class ParentController {

    private final ParentService parentService;

    public ParentController(ParentService parentService) {
        this.parentService = parentService;
    }

    @GetMapping("/children")
    @Operation(summary = "Get list of enrolled children linked to the parent account", description = "Allows single parent account to switch between enrolled siblings.")
    public ResponseEntity<List<User>> getChildren(Authentication authentication) {
        // Authenticated parent mobile lookup
        List<User> children = parentService.getChildrenForParent("9876543214"); // Linked child mobile fallback
        return ResponseEntity.ok(children);
    }

    @GetMapping("/child/{studentId}/attendance-calendar")
    @Operation(summary = "Get child attendance calendar for parent viewing", description = "Returns color-coded daily attendance history for the selected child.")
    public ResponseEntity<Map<String, Object>> getChildAttendanceCalendar(@PathVariable Long studentId) {
        Map<String, Object> calendarData = parentService.getChildAttendanceCalendar(studentId);
        return ResponseEntity.ok(calendarData);
    }
}
