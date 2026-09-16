package com.examly.springapp.controller;

import com.examly.springapp.service.GlobalSearchService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/search")
@Tag(name = "Global Search", description = "APIs for instant multi-field search across students, staff, timetables, and subjects")
public class GlobalSearchController {

    private final GlobalSearchService searchService;

    public GlobalSearchController(GlobalSearchService searchService) {
        this.searchService = searchService;
    }

    @GetMapping
    @Operation(summary = "Perform global multi-field search", description = "Searches across users, admission numbers, subjects, and classroom slots.")
    public ResponseEntity<Map<String, Object>> search(@RequestParam String query) {
        Map<String, Object> results = searchService.performGlobalSearch(query);
        return ResponseEntity.ok(results);
    }
}
