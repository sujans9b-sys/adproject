package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.FeeConcession;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.AttendanceRepository;
import com.examly.springapp.repository.FeeConcessionRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FeeService {

    private final FeeConcessionRepository feeRepository;
    private final UserRepository userRepository;
    private final AttendanceRepository attendanceRepository;

    public FeeService(FeeConcessionRepository feeRepository, UserRepository userRepository, AttendanceRepository attendanceRepository) {
        this.feeRepository = feeRepository;
        this.userRepository = userRepository;
        this.attendanceRepository = attendanceRepository;
    }

    public FeeConcession evaluateAttendanceLinkedConcession(Long studentId, Double baseFee) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        List<Attendance> history = attendanceRepository.findByStudentId(studentId);
        long totalDays = history.size();
        long presentDays = history.stream().filter(a -> a.getStatus().name().equals("PRESENT")).count();

        double attendancePercentage = totalDays > 0 ? ((double) presentDays / totalDays) * 100.0 : 100.0;

        boolean isWithdrawn = attendancePercentage < 75.0;
        double discount = isWithdrawn ? 0.0 : baseFee * 0.15; // 15% concession if >= 75% attendance

        FeeConcession concession = FeeConcession.builder()
                .student(student)
                .concessionType("ATTENDANCE_LINKED_SCHOLARSHIP")
                .originalFee(baseFee)
                .discountOrFineAmount(discount)
                .isWithdrawn(isWithdrawn)
                .reason(isWithdrawn ? "Attendance below 75% threshold - concession withdrawn" : "Attendance above 75% - concession granted")
                .createdAt(LocalDateTime.now())
                .build();

        return feeRepository.save(concession);
    }

    public List<FeeConcession> getStudentConcessions(Long studentId) {
        return feeRepository.findByStudentId(studentId);
    }
}
