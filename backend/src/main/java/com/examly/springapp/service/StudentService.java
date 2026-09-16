package com.examly.springapp.service;

import com.examly.springapp.enums.Role;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final UserRepository userRepository;

    public StudentService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllStudents() {
        return userRepository.findByRole(Role.STUDENT);
    }

    public User getStudentById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
        if (user.getRole() != Role.STUDENT) {
            throw new ResourceNotFoundException("User with ID: " + id + " is not a student");
        }
        return user;
    }

    public List<User> getStudentsByClassSection(String classSection) {
        return userRepository.findByGradeBand(classSection);
    }

    public User linkBiometricAndRfid(Long studentId, String biometricDeviceId, String rfidCardId) {
        User student = getStudentById(studentId);
        if (biometricDeviceId != null) student.setBiometricDeviceId(biometricDeviceId);
        if (rfidCardId != null) student.setRfidCardId(rfidCardId);
        return userRepository.save(student);
    }
}
