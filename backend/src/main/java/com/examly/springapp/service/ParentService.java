package com.examly.springapp.service;

import com.examly.springapp.enums.Role;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Attendance;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.AttendanceRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ParentService {

    private final UserRepository userRepository;
    private final AttendanceRepository attendanceRepository;

    public ParentService(UserRepository userRepository, AttendanceRepository attendanceRepository) {
        this.userRepository = userRepository;
        this.attendanceRepository = attendanceRepository;
    }

    public List<User> getChildrenForParent(String parentPhone) {
        return userRepository.findByRole(Role.STUDENT).stream()
                .filter(s -> parentPhone != null && parentPhone.equals(s.getPhone()))
                .toList();
    }

    public Map<String, Object> getChildAttendanceCalendar(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + studentId));

        List<Attendance> attendanceList = attendanceRepository.findByStudentId(studentId);

        Map<String, Object> calendarData = new HashMap<>();
        calendarData.put("studentId", student.getId());
        calendarData.put("studentName", student.getName());
        calendarData.put("gradeBand", student.getGradeBand());
        calendarData.put("attendanceRecords", attendanceList);
        calendarData.put("totalDays", attendanceList.size());
        calendarData.put("presentDays", attendanceList.stream().filter(a -> a.getStatus().name().equals("PRESENT")).count());

        return calendarData;
    }
}
