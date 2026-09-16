package com.examly.springapp.model;
import com.examly.springapp.enums.Role;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String name;
    @Column(nullable = false, unique = true)
    private String email;
    @Column(nullable = false)
    private String phone;
    @Column(nullable = false)
    private String password;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;
    private String admissionOrEmployeeNo;
    private String gradeBand;
    private String subject;
    private String biometricDeviceId;
    private String rfidCardId;
    private LocalDateTime createdAt;
    public User() {}
    public User(Long id, String name, String email, String phone, String password, Role role,
                String admissionOrEmployeeNo, String gradeBand, String subject,
                String biometricDeviceId, String rfidCardId, LocalDateTime createdAt) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.password = password;
        this.role = role;
        this.admissionOrEmployeeNo = admissionOrEmployeeNo;


        this.gradeBand = gradeBand;
        this.subject = subject;
        this.biometricDeviceId = biometricDeviceId;
        this.rfidCardId = rfidCardId;
        this.createdAt = createdAt;
    }
    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    public String getAdmissionOrEmployeeNo() { return admissionOrEmployeeNo; }
    public void setAdmissionOrEmployeeNo(String admissionOrEmployeeNo) 
    { this.admissionOrEmployeeNo = admissionOrEmployeeNo; }
    public String getGradeBand() { return gradeBand; }
    public void setGradeBand(String gradeBand) { this.gradeBand = gradeBand; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getBiometricDeviceId() { return biometricDeviceId; }
    public void setBiometricDeviceId(String biometricDeviceId) { this.biometricDeviceId = biometricDeviceId; }
    public String getRfidCardId() { return rfidCardId; }
    public void setRfidCardId(String rfidCardId) { this.rfidCardId = rfidCardId; }

    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public static UserBuilder builder() { return new UserBuilder(); }
    public static class UserBuilder {
        private Long id;
        private String name;
        private String email;
        private String phone;

        private Role role;
        private String admissionOrEmployeeNo;
        private String gradeBand;
        private String subject;
        private String biometricDeviceId;
        private String rfidCardId;
        private LocalDateTime createdAt;
        public UserBuilder id(Long id) { this.id = id; return this; }
        public UserBuilder name(String name) { this.name = name; return this; }
        public UserBuilder email(String email) { this.email = email; return this; }
        public UserBuilder phone(String phone) { this.phone = phone; return this; }
        
        public UserBuilder role(Role role) { this.role = role; return this; }
        public UserBuilder admissionOrEmployeeNo(String val) { this.admissionOrEmployeeNo = val; return this; }
        public UserBuilder gradeBand(String gradeBand) { this.gradeBand = gradeBand; return this; }
        public UserBuilder subject(String subject) { this.subject = subject; return this; }
        public UserBuilder biometricDeviceId(String val) { this.biometricDeviceId = val; return this; }
        public UserBuilder rfidCardId(String rfidCardId) { this.rfidCardId = rfidCardId; return this; }
        public UserBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }
        
        private String password;
        public UserBuilder password(String password) { this.password = password; return this; }
        public User build() {
            return new User(
                id, name, email, phone, password, role, 
                admissionOrEmployeeNo, gradeBand, subject, biometricDeviceId, rfidCardId, createdAt);
        }
    }
}
