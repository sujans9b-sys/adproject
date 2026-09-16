package com.examly.springapp.security;
import com.examly.springapp.enums.Role;
import com.examly.springapp.model.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
@Component
public class JwtUtils {
    @Value("${app.jwt.secret}")
    private String jwtSecret;
    @Value("${app.jwt.student-parent-expiration-ms:28800000}")
    private long studentParentExpirationMs; // 8 hours
    @Value("${app.jwt.teacher-expiration-ms:43200000}")
    private long teacherExpirationMs; // 12 hours
    @Value("${app.jwt.admin-principal-expiration-ms:86400000}")
    private long adminPrincipalExpirationMs; // 24 hours
    private SecretKey getSigningKey() {
        byte[] keyBytes = jwtSecret.getBytes(StandardCharsets.UTF_8);
        return Keys.hmacShaKeyFor(keyBytes);
    }
    public long getExpirationForRole(Role role) {
        if (role == null) return studentParentExpirationMs;
        if (role == Role.ADMIN || role == Role.PRINCIPAL) {
            return adminPrincipalExpirationMs;
        }
        if (role == Role.TEACHER || role == Role.CLASS_TEACHER) {
            return teacherExpirationMs;
        }
        return studentParentExpirationMs;
    }




    
    public String generateJwtToken(User user) {
        long durationMs = getExpirationForRole(user.getRole());
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + durationMs);

        return Jwts.builder()
                .subject(user.getEmail())
                .claim("id", user.getId())
                .claim("role", user.getRole().name())
                .claim("name", user.getName())
                .issuedAt(now)
                .expiration(expiryDate)
                .signWith(getSigningKey())
                .compact();
    }

    public String getUserEmailFromToken(String token) {
        Claims claims = Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
        return claims.getSubject();
    }

    public boolean validateJwtToken(String token) {
        try {
            Jwts.parser()
                    .verifyWith(getSigningKey())
                    .build()
                    .parseSignedClaims(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
