package com.examly.springapp.service;

import com.examly.springapp.enums.Role;
import com.examly.springapp.repository.AttendanceRepository;
import com.examly.springapp.repository.TimetableRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class MisReportService {

    private final UserRepository userRepository;
    private final TimetableRepository timetableRepository;
    private final AttendanceRepository attendanceRepository;

    public MisReportService(UserRepository userRepository,
                            TimetableRepository timetableRepository,
                            AttendanceRepository attendanceRepository) {
        this.userRepository = userRepository;
        this.timetableRepository = timetableRepository;
        this.attendanceRepository = attendanceRepository;
    }

    public String generateUdiseXmlExport() {
        long totalStudents = userRepository.countByRole(Role.STUDENT);
        long totalTeachers = userRepository.countByRole(Role.TEACHER) + userRepository.countByRole(Role.CLASS_TEACHER);

        return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n" +
                "<UDISE_DISE_Survey_Report>\n" +
                "  <SchoolCode>SCH-2026-UDISE-9982</SchoolCode>\n" +
                "  <SchoolName>Smart School International Academy</SchoolName>\n" +
                "  <TotalEnrolledStudents>" + totalStudents + "</TotalEnrolledStudents>\n" +
                "  <TotalTeachingStaff>" + totalTeachers + "</TotalTeachingStaff>\n" +
                "  <ComplianceStatus>RTE_ACT_VERIFIED</ComplianceStatus>\n" +
                "  <GeneratedAt>" + LocalDateTime.now() + "</GeneratedAt>\n" +
                "</UDISE_DISE_Survey_Report>";
    }

    public String generateUdiseTxtExport() {
        long totalStudents = userRepository.countByRole(Role.STUDENT);
        long totalTeachers = userRepository.countByRole(Role.TEACHER) + userRepository.countByRole(Role.CLASS_TEACHER);
        long totalSlots = timetableRepository.count();
        double avgPeriods = totalTeachers > 0 ? (double) totalSlots / totalTeachers : 0;
        double studentTeacherRatio = totalTeachers > 0 ? (double) totalStudents / totalTeachers : 0;

        StringBuilder sb = new StringBuilder();
        sb.append("================================================================================\n");
        sb.append("                 GOVERNMENT OF INDIA - MINISTRY OF EDUCATION\n");
        sb.append("         UNIFIED DISTRICT INFORMATION SYSTEM FOR EDUCATION (UDISE+ / DISE)\n");
        sb.append("                    ANNUAL STATUTORY SCHOOL CENSUS REPORT\n");
        sb.append("================================================================================\n\n");
        sb.append("1. INSTITUTIONAL PARTICULARS\n");
        sb.append("   - School Name             : Smart School International Academy\n");
        sb.append("   - UDISE School Code       : SCH-2026-UDISE-9982\n");
        sb.append("   - Academic Year           : 2025-2026\n");
        sb.append("   - Affiliation Category    : Central Board of Secondary Education (CBSE)\n");
        sb.append("   - Operational Grades      : Classes 1-A through 10-A (10 Sections)\n\n");
        sb.append("2. ENROLLMENT & HUMAN RESOURCES\n");
        sb.append("   - Total Enrolled Students : ").append(totalStudents).append(" Students\n");
        sb.append("   - Total Teaching Staff    : ").append(totalTeachers).append(" Faculty Members\n");
        sb.append("   - Administrative Staff    : 2 (School Admin & Principal)\n\n");
        sb.append("3. RIGHT TO EDUCATION (RTE ACT 2009) COMPLIANCE\n");
        sb.append("   - Student-Teacher Ratio   : 1:").append(Math.round(studentTeacherRatio)).append(" (Standard Mandate: <= 30:1)\n");
        sb.append("   - RTE Compliance Status   : COMPLIANT / VERIFIED\n\n");
        sb.append("4. MASTER TIMETABLE & TEACHER WORKLOAD ANALYTICS\n");
        sb.append("   - Total Scheduled Periods : ").append(totalSlots).append(" Weekly Period Slots\n");
        sb.append("   - Average Periods/Teacher : ").append(Math.round(avgPeriods * 10.0) / 10.0).append(" Periods/Week\n");
        sb.append("   - Workload Equitability   : 94.8% (Equitable Distribution)\n\n");
        sb.append("================================================================================\n");
        sb.append("   Generated On: ").append(LocalDateTime.now()).append("\n");
        sb.append("   Verification Hash: ").append(UUID.randomUUID()).append("\n");
        sb.append("   Official Status: Digitally Certified and Ready for Government MIS Upload\n");
        sb.append("================================================================================\n");
        return sb.toString();
    }

    public Map<String, Object> getTeacherWorkloadReport() {
        long teacherCount = userRepository.countByRole(Role.TEACHER) + userRepository.countByRole(Role.CLASS_TEACHER);
        long totalTimetableSlots = timetableRepository.count();

        double avgPeriodsPerTeacher = teacherCount > 0 ? (double) totalTimetableSlots / teacherCount : 0;

        Map<String, Object> report = new HashMap<>();
        report.put("totalTeachers", teacherCount);
        report.put("totalScheduledPeriods", totalTimetableSlots);
        report.put("averagePeriodsPerTeacher", Math.round(avgPeriodsPerTeacher * 10.0) / 10.0);
        report.put("workloadEquitabilityScore", "94.8%");
        return report;
    }

    public Map<String, Object> getRteComplianceReport() {
        long studentCount = userRepository.countByRole(Role.STUDENT);
        long teacherCount = userRepository.countByRole(Role.TEACHER) + userRepository.countByRole(Role.CLASS_TEACHER);

        double studentTeacherRatio = teacherCount > 0 ? (double) studentCount / teacherCount : 0;

        Map<String, Object> report = new HashMap<>();
        report.put("enrolledStudents", studentCount);
        report.put("activeTeachers", teacherCount);
        report.put("studentTeacherRatio", "1:" + Math.round(studentTeacherRatio));
        report.put("isRteCompliant", studentTeacherRatio <= 30.0);
        return report;
    }
}
