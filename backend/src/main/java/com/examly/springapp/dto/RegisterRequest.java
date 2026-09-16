package com.examly.springapp.dto;

import com.examly.springapp.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class RegisterRequest {

    @NotBlank(message = "Name is required")
    private String name;

    @NotBlank(message = "Email is required")
    @Email(message = "Please enter a valid email address")
    private String email;

    @NotBlank(message = "Phone Number is required")
    private String phone;

    @NotBlank(message = "Password is required")
    private String password;

    @NotNull(message = "Role is required")
    private Role role;

    private String admissionOrEmployeeNo;
    private String gradeBand;
    private String subject;
    private String biometricDeviceId;
    private String rfidCardId;

    public RegisterRequest() {}

    public RegisterRequest(String name, String email, String phone, String password, Role role,
                           String admissionOrEmployeeNo, String gradeBand, String subject,
                           String biometricDeviceId, String rfidCardId) {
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
    }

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
    public void setAdmissionOrEmployeeNo(String admissionOrEmployeeNo) { this.admissionOrEmployeeNo = admissionOrEmployeeNo; }

    public String getGradeBand() { return gradeBand; }
    public void setGradeBand(String gradeBand) { this.gradeBand = gradeBand; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getBiometricDeviceId() { return biometricDeviceId; }
    public void setBiometricDeviceId(String biometricDeviceId) { this.biometricDeviceId = biometricDeviceId; }

    public String getRfidCardId() { return rfidCardId; }
    public void setRfidCardId(String rfidCardId) { this.rfidCardId = rfidCardId; }
}
