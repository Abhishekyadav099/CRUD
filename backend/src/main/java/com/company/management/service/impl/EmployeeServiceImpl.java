package com.company.management.service.impl;

import com.company.management.dto.EmployeeRequestDto;
import com.company.management.dto.EmployeeResponseDto;
import com.company.management.dto.PagedResponseDto;
import com.company.management.exception.ResourceNotFoundException;
import com.company.management.model.Department;
import com.company.management.model.Employee;
import com.company.management.repository.DepartmentRepository;
import com.company.management.repository.EmployeeRepository;
import com.company.management.service.EmployeeService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    public EmployeeServiceImpl(EmployeeRepository employeeRepository, DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    @Override
    public EmployeeResponseDto createEmployee(EmployeeRequestDto requestDto) {
        Department department = findDepartment(requestDto.getDepartmentId());

        Employee employee = Employee.builder()
                .address(requestDto.getAddress().trim())
                .pin(requestDto.getPin().trim())
                .email(requestDto.getEmail().trim())
                .contact(requestDto.getContact().trim())
                .department(department)
                .build();

        return toResponse(employeeRepository.save(employee));
    }

    @Override
    public PagedResponseDto<EmployeeResponseDto> getAllEmployees(String search, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Employee> employeePage;

        if (search != null && !search.isBlank()) {
            var filteredEmployees = employeeRepository
                    .findByEmailContainingIgnoreCaseOrAddressContainingIgnoreCase(search, search);
            int start = Math.min((int) pageable.getOffset(), filteredEmployees.size());
            int end = Math.min((start + pageable.getPageSize()), filteredEmployees.size());
            employeePage = new PageImpl<>(filteredEmployees.subList(start, end), pageable, filteredEmployees.size());
        } else {
            employeePage = employeeRepository.findAll(pageable);
        }

        return PagedResponseDto.<EmployeeResponseDto>builder()
                .content(employeePage.getContent().stream().map(this::toResponse).toList())
                .page(employeePage.getNumber())
                .size(employeePage.getSize())
                .totalElements(employeePage.getTotalElements())
                .totalPages(employeePage.getTotalPages())
                .build();
    }

    @Override
    public EmployeeResponseDto getEmployeeById(Long id) {
        Employee employee = findEmployee(id);
        return toResponse(employee);
    }

    @Override
    public EmployeeResponseDto updateEmployee(Long id, EmployeeRequestDto requestDto) {
        Employee employee = findEmployee(id);
        Department department = findDepartment(requestDto.getDepartmentId());

        employee.setAddress(requestDto.getAddress().trim());
        employee.setPin(requestDto.getPin().trim());
        employee.setEmail(requestDto.getEmail().trim());
        employee.setContact(requestDto.getContact().trim());
        employee.setDepartment(department);

        return toResponse(employeeRepository.save(employee));
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = findEmployee(id);
        employeeRepository.delete(employee);
    }

    private Employee findEmployee(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }

    private Department findDepartment(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    private EmployeeResponseDto toResponse(Employee employee) {
        return EmployeeResponseDto.builder()
                .id(employee.getId())
                .address(employee.getAddress())
                .pin(employee.getPin())
                .email(employee.getEmail())
                .contact(employee.getContact())
                .departmentId(employee.getDepartment().getId())
                .departmentName(employee.getDepartment().getName())
                .build();
    }
}
