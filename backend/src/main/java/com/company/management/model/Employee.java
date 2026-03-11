package com.company.management.model;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "employee")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String address;

    private String pin;

    private String email;

    private String contact;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id", nullable = false)
    private Department department;

    public Employee() {}

    public Employee(Long id, String address, String pin, String email, String contact, Department department) {
        this.id = id;
        this.address = address;
        this.pin = pin;
        this.email = email;
        this.contact = contact;
        this.department = department;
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
    public Department getDepartment() { return department; }
    public void setDepartment(Department department) { this.department = department; }

    public static EmployeeBuilder builder() {
        return new EmployeeBuilder();
    }

    public static class EmployeeBuilder {
        private Long id;
        private String address;
        private String pin;
        private String email;
        private String contact;
        private Department department;

        public EmployeeBuilder id(Long id) { this.id = id; return this; }
        public EmployeeBuilder address(String address) { this.address = address; return this; }
        public EmployeeBuilder pin(String pin) { this.pin = pin; return this; }
        public EmployeeBuilder email(String email) { this.email = email; return this; }
        public EmployeeBuilder contact(String contact) { this.contact = contact; return this; }
        public EmployeeBuilder department(Department department) { this.department = department; return this; }

        public Employee build() {
            return new Employee(id, address, pin, email, contact, department);
        }
    }
}
