package com.examly.springapp.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${app.admin.email:admin@school.com}")
    private String adminEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendEmail(String toEmail, String subject, String bodyText) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(adminEmail);
            message.setTo(toEmail != null ? toEmail : adminEmail);
            message.setSubject(subject);
            message.setText(bodyText);

            mailSender.send(message);
            logger.info("Email dispatched successfully to: {}", toEmail);
        } catch (Exception e) {
            logger.warn("SMTP gateway unreachable - logged email message body for [{}]: Subject: '{}' | Content: '{}'", toEmail, subject, bodyText);
        }
    }

    public void sendOtpEmail(String toEmail, String otpCode) {
        String recipient = (toEmail == null || toEmail.isBlank() || toEmail.equalsIgnoreCase("admin")) ? adminEmail : toEmail;
        String subject = "School Management System - One-Time Password (OTP)";
        String text = "Dear User,\n\nYour 6-digit One-Time Password (OTP) for account verification is: " + otpCode + 
                      "\n\nThis OTP is valid for 15 minutes. Do not share this code with anyone.\n\nRegards,\nSchool Administration Team";
        sendEmail(recipient, subject, text);
    }

    public void sendAbsenceNotificationEmail(String parentEmail, String studentName, String date) {
        String subject = "ATTENDANCE ALERT: Absence Recorded for " + studentName;
        String text = "Dear Parent,\n\nThis is to inform you that your child, " + studentName + 
                      ", was marked ABSENT on " + date + ".\n\nIf this absence was unexpected, please contact the school class teacher immediately.\n\nRegards,\nSchool Administration";
        sendEmail(parentEmail, subject, text);
    }
}
