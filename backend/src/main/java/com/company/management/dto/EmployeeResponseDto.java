package com.company.management.dto;

public class EmployeeResponseDto {

    private Long id;
    private String address;
    private String pin;
    private String email;
    private String contact;
    private Long departmentId;
    private String departmentName;

    public EmployeeResponseDto() {}

    public EmployeeResponseDto(Long id, String address, String pin, String email, String contact, Long departmentId, String departmentName) {
        this.id = id;
        this.address = address;
        this.pin = pin;
        this.email = email;
        this.contact = contact;
        this.departmentId = departmentId;
        this.departmentName = departmentName;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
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
    public String getDepartmentName() { return departmentName; }
    public void setDepartmentName(String departmentName) { this.departmentName = departmentName; }

    public static EmployeeResponseDtoBuilder builder() {
        return new EmployeeResponseDtoBuilder();
    }

    public static class EmployeeResponseDtoBuilder {
        private Long id;
        private String address;
        private String pin;
        private String email;
        private String contact;
        private Long departmentId;
        private String departmentName;

        public EmployeeResponseDtoBuilder id(Long id) { this.id = id; return this; }
        public EmployeeResponseDtoBuilder address(String address) { this.address = address; return this; }
        public EmployeeResponseDtoBuilder pin(String pin) { this.pin = pin; return this; }
        public EmployeeResponseDtoBuilder email(String email) { this.email = email; return this; }
        public EmployeeResponseDtoBuilder contact(String contact) { this.contact = contact; return this; }
        public EmployeeResponseDtoBuilder departmentId(Long departmentId) { this.departmentId = departmentId; return this; }
        public EmployeeResponseDtoBuilder departmentName(String departmentName) { this.departmentName = departmentName; return this; }

        public EmployeeResponseDto build() {
            return new EmployeeResponseDto(id, address, pin, email, contact, departmentId, departmentName);
        }
    }
}
