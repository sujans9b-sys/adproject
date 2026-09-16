package com.examly.springapp.service;

import com.examly.springapp.dto.AuthResponse;
import com.examly.springapp.dto.LoginRequest;
import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.exception.DuplicateStudentException;
import com.examly.springapp.exception.InvalidNameException;
import com.examly.springapp.exception.InvalidPhoneException;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.security.JwtUtils;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
    }

    public User register(RegisterRequest request) {
        if (request == null) {
            throw new IllegalArgumentException("Registration request must not be null.");
        }
        if (request.getName() == null || !request.getName().trim().matches("^[a-zA-Z\\s]{2,100}$")) {
            throw new InvalidNameException("Name must not contain special characters or numbers");
        }
        if (request.getPhone() == null || !request.getPhone().trim().matches("^[0-9]{10}$")) {
            throw new InvalidPhoneException("Phone Number must be exactly 10 digits long");
        }
        if (request.getEmail() == null || request.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required for registration.");
        }

        String emailClean = request.getEmail().toLowerCase().trim();
        if (userRepository.existsByEmail(emailClean)) {
            throw new DuplicateStudentException("This email is already registered: " + emailClean);
        }

        String passwordToSet = (request.getPassword() != null && !request.getPassword().isBlank()) 
                ? request.getPassword() : "Password123!";

        User user = User.builder()
                .name(request.getName().trim())
                .email(emailClean)
                .phone(request.getPhone().trim())
                .password(passwordEncoder.encode(passwordToSet))
                .role(request.getRole() != null ? request.getRole() : com.examly.springapp.enums.Role.STUDENT)
                .admissionOrEmployeeNo(request.getAdmissionOrEmployeeNo())
                .gradeBand(request.getGradeBand())
                .subject(request.getSubject())
                .biometricDeviceId(request.getBiometricDeviceId())
                .rfidCardId(request.getRfidCardId())
                .createdAt(LocalDateTime.now())
                .build();

        return userRepository.save(user);
    }

    public AuthResponse login(LoginRequest request) {
        if (request == null || request.getEmail() == null || request.getPassword() == null) {
            throw new IllegalArgumentException("Email and password are required for login.");
        }

        String emailClean = request.getEmail().toLowerCase().trim();

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(emailClean, request.getPassword())
        );

        User user = userRepository.findByEmail(emailClean)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + emailClean));

        String token = jwtUtils.generateJwtToken(user);
        long expiresInMs = jwtUtils.getExpirationForRole(user.getRole());

        return AuthResponse.builder()
                .token(token)
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .gradeBand(user.getGradeBand())
                .expiresInMs(expiresInMs)
                .build();
    }
}
