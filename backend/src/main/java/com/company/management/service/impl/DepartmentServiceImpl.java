package com.company.management.service.impl;

import com.company.management.dto.DepartmentRequestDto;
import com.company.management.dto.DepartmentResponseDto;
import com.company.management.exception.BadRequestException;
import com.company.management.exception.ResourceNotFoundException;
import com.company.management.model.Department;
import com.company.management.repository.DepartmentRepository;
import com.company.management.repository.EmployeeRepository;
import com.company.management.service.DepartmentService;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;

    public DepartmentServiceImpl(DepartmentRepository departmentRepository, EmployeeRepository employeeRepository) {
        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
    }

    @Override
    public DepartmentResponseDto createDepartment(DepartmentRequestDto requestDto) {
        Department department = Department.builder()
                .name(requestDto.getName().trim())
                .build();

        return toResponse(departmentRepository.save(department));
    }

    @Override
    public List<DepartmentResponseDto> getAllDepartments() {
        return departmentRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public DepartmentResponseDto getDepartmentById(Long id) {
        Department department = findDepartment(id);
        return toResponse(department);
    }

    @Override
    public DepartmentResponseDto updateDepartment(Long id, DepartmentRequestDto requestDto) {
        Department department = findDepartment(id);
        department.setName(requestDto.getName().trim());
        return toResponse(departmentRepository.save(department));
    }

    @Override
    public void deleteDepartment(Long id) {
        Department department = findDepartment(id);
        if (employeeRepository.existsByDepartmentId(id)) {
            throw new BadRequestException("Cannot delete department with assigned employees");
        }
        departmentRepository.delete(department);
    }

    private Department findDepartment(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    private DepartmentResponseDto toResponse(Department department) {
        return DepartmentResponseDto.builder()
                .id(department.getId())
                .name(department.getName())
                .build();
    }
}
