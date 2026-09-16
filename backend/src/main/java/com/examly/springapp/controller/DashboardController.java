package com.examly.springapp.controller;

import com.examly.springapp.enums.Role;
import com.examly.springapp.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@Tag(name = "Analytics & Dashboards", description = "APIs for role-aware KPI summary cards, attendance trends, and early warning queue")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/metrics")
    @Operation(summary = "Get role-aware KPI metrics and summary cards", description = "Delivers tailored dashboard KPIs based on authenticated role (Admin, Principal, Teacher, Student, Parent).")
    public ResponseEntity<Map<String, Object>> getDashboardMetrics(
            Authentication authentication,
            @RequestParam(required = false, defaultValue = "ADMIN") Role role) {
        String userEmail = (authentication != null && authentication.getName() != null) ? authentication.getName() : "admin@school.com";
        Map<String, Object> metrics = dashboardService.getRoleAwareDashboardMetrics(userEmail, role);
        return ResponseEntity.ok(metrics);
    }
}
