package com.examly.springapp.controller;

import com.examly.springapp.service.ReportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/reports")
@Tag(name = "MIS Reporting & Compliance", description = "APIs for statutory government DISE/UDISE export and RTE Act compliance reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping(value = "/udise-export", produces = {MediaType.APPLICATION_XML_VALUE, MediaType.TEXT_XML_VALUE, MediaType.TEXT_PLAIN_VALUE, "*/*"})
    @Operation(summary = "Export DISE/UDISE annual survey report in XML format", description = "Generates XML file compliant with government education reporting standards.")
    public ResponseEntity<String> exportUdiseXml() {
        String xmlContent = reportService.generateDiseUdiseXmlExport();
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, "application/xml; charset=UTF-8")
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=udise_report_2025.xml")
                .body(xmlContent);
    }

    @GetMapping("/student-teacher-ratio")
    @Operation(summary = "Get student-teacher ratio RTE Act compliance report", description = "Verifies school compliance against the 30:1 RTE minimum standard.")
    public ResponseEntity<Map<String, Object>> getStudentTeacherRatio() {
        Map<String, Object> report = reportService.getStudentTeacherRatioComplianceReport();
        return ResponseEntity.ok(report);
    }
}
