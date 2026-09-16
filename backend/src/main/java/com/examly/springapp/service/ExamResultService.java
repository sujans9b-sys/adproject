package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.ExamResult;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.AttendanceRepository;
import com.examly.springapp.repository.ExamResultRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ExamResultService {

    private final ExamResultRepository examResultRepository;
    private final UserRepository userRepository;
    private final AttendanceRepository attendanceRepository;

    public ExamResultService(ExamResultRepository examResultRepository, UserRepository userRepository, AttendanceRepository attendanceRepository) {
        this.examResultRepository = examResultRepository;
        this.userRepository = userRepository;
        this.attendanceRepository = attendanceRepository;
    }

    public ExamResult recordResult(ExamResult result) {
        return examResultRepository.save(result);
    }

    public List<ExamResult> getStudentResults(Long studentId) {
        return examResultRepository.findByStudentId(studentId);
    }

    public Map<String, Object> checkExamEligibilityAndReadiness(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        List<Attendance> attendanceHistory = attendanceRepository.findByStudentId(studentId);
        long totalDays = attendanceHistory.size();
        long presentDays = attendanceHistory.stream()
                .filter(a -> a.getStatus().name().equals("PRESENT") || a.getStatus().name().equals("EXCUSED"))
                .count();

        double attendancePercentage = totalDays > 0 ? ((double) presentDays / totalDays) * 100.0 : 100.0;
        boolean isEligibleForExams = attendancePercentage >= 75.0;

        List<ExamResult> results = examResultRepository.findByStudentId(studentId);
        double averageScore = results.stream().mapToDouble(ExamResult::getMarksObtained).average().orElse(0.0);

        Map<String, Object> response = new HashMap<>();
        response.put("studentId", student.getId());
        response.put("studentName", student.getName());
        response.put("attendancePercentage", attendancePercentage);
        response.put("isEligibleForExams", isEligibleForExams);
        response.put("academicAverageScore", averageScore);
        response.put("examReadinessCompositeScore", (attendancePercentage * 0.4) + (averageScore * 0.6));

        return response;
    }
}
