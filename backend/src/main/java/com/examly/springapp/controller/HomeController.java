package com.examly.springapp.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/home")
@Tag(name = "Home & Diagnostics", description = "Public landing APIs, diagnostics, and system overview")
public class HomeController {

    @GetMapping
    @Operation(summary = "Get school management system landing overview", description = "Returns system information and operational status.")
    public ResponseEntity<Map<String, String>> getHomeOverview() {
        return ResponseEntity.ok(Map.of(
                "system", "School Timetable and Attendance Management System",
                "status", "ACTIVE",
                "apiVersion", "1.0",
                "swaggerUrl", "/swagger-ui/index.html"
        ));
    }
}
