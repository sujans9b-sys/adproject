package com.examly.springapp.controller;

import com.examly.springapp.dto.AuthResponse;
import com.examly.springapp.dto.LoginRequest;
import com.examly.springapp.dto.RegisterRequest;
import com.examly.springapp.model.User;
import com.examly.springapp.service.AuthService;
import com.examly.springapp.service.SmsOtpService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication & OTP", description = "Endpoints for user registration, JWT authentication, and Email/SMS OTP verification")
public class AuthController {

    private final AuthService authService;
    private final SmsOtpService smsOtpService;

    public AuthController(AuthService authService, SmsOtpService smsOtpService) {
        this.authService = authService;
        this.smsOtpService = smsOtpService;
    }

    @PostMapping("/register")
    @Operation(summary = "Register a new student, teacher, parent, or admin user")
    public ResponseEntity<User> register(@Valid @RequestBody RegisterRequest request) {
        User registeredUser = authService.register(request);
        return new ResponseEntity<>(registeredUser, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    @Operation(summary = "Authenticate user credentials and obtain role-scoped JWT token")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/send-otp")
    @Operation(summary = "Send Email & SMS 6-digit OTP", description = "Generates and dispatches OTP to target user email or phone.")
    public ResponseEntity<Map<String, String>> sendOtp(
            @RequestParam(required = false, defaultValue = "admin@school.com") 
            @Parameter(description = "Target email or phone number (e.g. admin@school.com or 9876543210)") 
            String target) {
        String generatedOtp = smsOtpService.generateAndSendOtp(target);
        return ResponseEntity.ok(Map.of(
                "message", "OTP sent successfully to " + target,
                "target", target,
                "status", "DISPATCHED",
                "otpCode", generatedOtp
        ));
    }

    @PostMapping("/verify-otp")
    @Operation(summary = "Verify 6-digit Email/SMS OTP", description = "Validates 6-digit OTP for account activation or password reset within 15 minutes.")
    public ResponseEntity<Map<String, Object>> verifyOtp(
            @RequestParam String target,
            @RequestParam String otp) {
        boolean isValid = smsOtpService.verifyOtp(target, otp);
        if (isValid) {
            return ResponseEntity.ok(Map.of(
                    "status", "SUCCESS",
                    "message", "OTP verified successfully for " + target
            ));
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(Map.of(
                    "status", "FAILED",
                    "error", "Invalid or expired OTP"
            ));
        }
    }
}
