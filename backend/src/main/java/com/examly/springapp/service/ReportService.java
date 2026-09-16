package com.examly.springapp.service;

import com.examly.springapp.enums.Role;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.AttendanceRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportService {

    private final UserRepository userRepository;
    private final AttendanceRepository attendanceRepository;

    public ReportService(UserRepository userRepository, AttendanceRepository attendanceRepository) {
        this.userRepository = userRepository;
        this.attendanceRepository = attendanceRepository;
    }

    public String generateDiseUdiseXmlExport() {
        long studentCount = userRepository.findByRole(Role.STUDENT).size();
        long teacherCount = userRepository.findByRoleIn(List.of(Role.TEACHER, Role.CLASS_TEACHER)).size();

        return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" +
               "<UDISE_Report year=\"2025-2026\">\n" +
               "  <SchoolCode>SCH-UDISE-9901</SchoolCode>\n" +
               "  <TotalStudents>" + studentCount + "</TotalStudents>\n" +
               "  <TotalTeachers>" + teacherCount + "</TotalTeachers>\n" +
               "  <StudentTeacherRatio>" + (teacherCount > 0 ? (studentCount / teacherCount) : 0) + ":1</StudentTeacherRatio>\n" +
               "  <Status>COMPLIANT</Status>\n" +
               "</UDISE_Report>";
    }

    public Map<String, Object> getStudentTeacherRatioComplianceReport() {
        long studentCount = userRepository.findByRole(Role.STUDENT).size();
        long teacherCount = userRepository.findByRoleIn(List.of(Role.TEACHER, Role.CLASS_TEACHER)).size();
        double ratio = teacherCount > 0 ? (double) studentCount / teacherCount : 0.0;

        Map<String, Object> report = new HashMap<>();
        report.put("totalStudents", studentCount);
        report.put("totalTeachers", teacherCount);
        report.put("calculatedRatio", String.format("%.2f:1", ratio));
        report.put("rteActMinimumStandardRatio", "30.00:1");
        report.put("isCompliant", ratio <= 30.0);

        return report;
    }
}
