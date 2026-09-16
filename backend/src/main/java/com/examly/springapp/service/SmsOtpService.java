package com.examly.springapp.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class SmsOtpService {

    private static final Logger logger = LoggerFactory.getLogger(SmsOtpService.class);
    private static final SecureRandom random = new SecureRandom();

    @Value("${app.admin.phone:9876543210}")
    private String adminPhone;

    @Value("${app.admin.email:admin@school.com}")
    private String adminEmail;

    private final EmailService emailService;

    private final Map<String, OtpDetails> otpStorage = new ConcurrentHashMap<>();

    public SmsOtpService(EmailService emailService) {
        this.emailService = emailService;
    }

    public static class OtpDetails {
        private final String code;
        private final LocalDateTime expiresAt;

        public OtpDetails(String code, LocalDateTime expiresAt) {
            this.code = code;
            this.expiresAt = expiresAt;
        }

        public String getCode() { return code; }
        public LocalDateTime getExpiresAt() { return expiresAt; }
    }

    public String generateAndSendOtp(String target) {
        String destination = (target == null || target.isBlank() || target.equalsIgnoreCase("admin")) 
                ? adminEmail : target;
        String phoneDestination = (target == null || target.isBlank() || target.equalsIgnoreCase("admin")) 
                ? adminPhone : target;

        int otpNum = 100000 + random.nextInt(900000);
        String otpCode = String.valueOf(otpNum);

        otpStorage.put(destination.toLowerCase(), new OtpDetails(otpCode, LocalDateTime.now().plusMinutes(15)));
        otpStorage.put(phoneDestination, new OtpDetails(otpCode, LocalDateTime.now().plusMinutes(15)));

        logger.info("[SMS/OTP GATEWAY] Generated OTP {} for recipient target: {} / Mobile: {}", otpCode, destination, phoneDestination);

        emailService.sendOtpEmail(destination, otpCode);

        return otpCode;
    }

    public boolean verifyOtp(String target, String inputOtp) {
        if (target == null || inputOtp == null) return false;
        String key = target.toLowerCase();

        OtpDetails details = otpStorage.get(key);
        if (details == null && key.equalsIgnoreCase("admin")) {
            details = otpStorage.get(adminPhone);
        }

        if (details != null && details.getExpiresAt().isAfter(LocalDateTime.now()) && details.getCode().equals(inputOtp.trim())) {
            otpStorage.remove(key);
            return true;
        }
        return false;
    }
}
