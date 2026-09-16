package com.examly.springapp.service;

import com.examly.springapp.enums.Role;
import com.examly.springapp.exception.DuplicateStudentException;
import com.examly.springapp.exception.InvalidNameException;
import com.examly.springapp.exception.InvalidPhoneException;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User createUser(User user) {
        if (user == null) {
            throw new IllegalArgumentException("User details must not be null.");
        }

        // Force ID to null for new user creation so MySQL auto-increments the primary key
        user.setId(null);

        validateUserData(user.getName(), user.getPhone(), user.getEmail(), null);

        if (user.getPassword() != null && !user.getPassword().isBlank() && !user.getPassword().startsWith("$2a$")) {
            user.setPassword(passwordEncoder.encode(user.getPassword()));
        } else if (user.getPassword() == null || user.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode("Password123!"));
        }

        if (user.getCreatedAt() == null) {
            user.setCreatedAt(LocalDateTime.now());
        }

        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with ID: " + id));
    }

    public User getProfile(String email) {
        String searchEmail = (email != null && !email.isBlank()) ? email : "admin@school.com";
        return userRepository.findByEmail(searchEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User profile not found for email: " + searchEmail));
    }

    public List<User> getUsersByRole(Role role) {
        return userRepository.findByRole(role);
    }

    public List<User> getAllTeachers() {
        return userRepository.findByRoleIn(List.of(Role.TEACHER, Role.CLASS_TEACHER));
    }

    public List<User> getStudentsByClassSection(String classSection) {
        return userRepository.findByGradeBand(classSection);
    }

    public User updateUser(Long id, User updateDetails) {
        User existingUser = getUserById(id);

        validateUserData(updateDetails.getName(), updateDetails.getPhone(), updateDetails.getEmail(), id);

        if (updateDetails.getName() != null) existingUser.setName(updateDetails.getName());
        if (updateDetails.getEmail() != null) existingUser.setEmail(updateDetails.getEmail());
        if (updateDetails.getPhone() != null) existingUser.setPhone(updateDetails.getPhone());
        if (updateDetails.getRole() != null) existingUser.setRole(updateDetails.getRole());
        if (updateDetails.getAdmissionOrEmployeeNo() != null) existingUser.setAdmissionOrEmployeeNo(updateDetails.getAdmissionOrEmployeeNo());
        if (updateDetails.getGradeBand() != null) existingUser.setGradeBand(updateDetails.getGradeBand());
        if (updateDetails.getSubject() != null) existingUser.setSubject(updateDetails.getSubject());
        if (updateDetails.getBiometricDeviceId() != null) existingUser.setBiometricDeviceId(updateDetails.getBiometricDeviceId());
        if (updateDetails.getRfidCardId() != null) existingUser.setRfidCardId(updateDetails.getRfidCardId());

        if (updateDetails.getPassword() != null && !updateDetails.getPassword().isBlank() && !updateDetails.getPassword().startsWith("$2a$")) {
            existingUser.setPassword(passwordEncoder.encode(updateDetails.getPassword()));
        }

        return userRepository.save(existingUser);
    }

    public void deleteUser(Long id) {
        User existingUser = getUserById(id);
        userRepository.delete(existingUser);
    }

    private void validateUserData(String name, String phone, String email, Long currentUserId) {
        if (name != null && !name.matches("^[a-zA-Z\\s]{2,100}$")) {
            throw new InvalidNameException("Name must not contain special characters or numbers");
        }
        if (phone != null && !phone.matches("^[0-9]{10}$")) {
            throw new InvalidPhoneException("Phone Number must be exactly 10 digits long");
        }
        if (email != null) {
            userRepository.findByEmail(email).ifPresent(u -> {
                if (currentUserId == null || !u.getId().equals(currentUserId)) {
                    throw new DuplicateStudentException("This email is already registered: " + email);
                }
            });
        }
    }
}
