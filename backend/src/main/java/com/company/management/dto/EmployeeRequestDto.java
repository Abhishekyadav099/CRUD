package com.company.management.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class EmployeeRequestDto {

    @NotBlank(message = "Address is required")
    @Size(max = 255, message = "Address must not exceed 255 characters")
    private String address;

    @NotBlank(message = "Pin is required")
    @Size(max = 20, message = "Pin must not exceed 20 characters")
    private String pin;

    @NotBlank(message = "Email is required")
    @Email(message = "Please enter a valid email address")
    private String email;

    @NotBlank(message = "Contact number is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Contact must be exactly 10 digits")
    private String contact;

    @NotNull(message = "Department is required")
    private Long departmentId;

    public EmployeeRequestDto() {}

    public EmployeeRequestDto(String address, String pin, String email, String contact, Long departmentId) {
        this.address = address;
        this.pin = pin;
        this.email = email;
        this.contact = contact;
        this.departmentId = departmentId;
    }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getPin() { return pin; }
    public void setPin(String pin) { this.pin = pin; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getContact() { return contact; }
    public void setContact(String contact) { this.contact = contact; }
    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
}
