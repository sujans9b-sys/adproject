package com.examly.springapp.controller;

import com.examly.springapp.service.MisReportService;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/reports")
public class MisReportController {

    private final MisReportService misReportService;

    public MisReportController(MisReportService misReportService) {
        this.misReportService = misReportService;
    }

    @GetMapping(value = "/udise/xml", produces = {MediaType.APPLICATION_XML_VALUE, MediaType.TEXT_XML_VALUE, MediaType.TEXT_PLAIN_VALUE, "*/*"})
    public ResponseEntity<String> getUdiseXmlReport() {
        String xml = misReportService.generateUdiseXmlExport();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, "application/xml; charset=UTF-8")
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"UDISE_DISE_Report.xml\"")
                .body(xml);
    }

    @GetMapping(value = {"/udise/txt", "/udise-txt"}, produces = {MediaType.TEXT_PLAIN_VALUE, "*/*"})
    public ResponseEntity<String> getUdiseTxtReport() {
        String txt = misReportService.generateUdiseTxtExport();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, "text/plain; charset=UTF-8")
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"UDISE_DISE_Report.txt\"")
                .body(txt);
    }

    @GetMapping("/teacher-workload")
    public ResponseEntity<Map<String, Object>> getTeacherWorkloadReport() {
        return ResponseEntity.ok(misReportService.getTeacherWorkloadReport());
    }

    @GetMapping("/rte-compliance")
    public ResponseEntity<Map<String, Object>> getRteComplianceReport() {
        return ResponseEntity.ok(misReportService.getRteComplianceReport());
    }
}
