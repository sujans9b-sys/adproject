package com.examly.springapp.service;

import com.examly.springapp.model.AuditLog;
import com.examly.springapp.repository.AuditLogRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AuditLogService {

    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    public AuditLog logEvent(Long userId, String email, String role, String action, String resource, String ipAddress, String details) {
        AuditLog log = AuditLog.builder()
                .userId(userId)
                .userEmail(email)
                .userRole(role)
                .action(action)
                .resource(resource)
                .ipAddress(ipAddress)
                .timestamp(LocalDateTime.now())
                .details(details)
                .build();

        return auditLogRepository.save(log);
    }

    public List<AuditLog> getRecentAuditLogs() {
        return auditLogRepository.findTop50ByOrderByTimestampDesc();
    }

    public List<AuditLog> getUserAuditLogs(Long userId) {
        return auditLogRepository.findByUserIdOrderByTimestampDesc(userId);
    }
}
