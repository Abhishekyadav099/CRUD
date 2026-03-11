package com.company.management.service.impl;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import com.company.management.dto.DepartmentRequestDto;
import com.company.management.dto.DepartmentResponseDto;
import com.company.management.model.Department;
import com.company.management.repository.DepartmentRepository;
import com.company.management.repository.EmployeeRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

@ExtendWith(MockitoExtension.class)
public class DepartmentServiceImplTest {

    @Mock
    private DepartmentRepository departmentRepository;

    @Mock
    private EmployeeRepository employeeRepository;

    @InjectMocks
    private DepartmentServiceImpl departmentService;

    private Department department;
    private DepartmentRequestDto requestDto;

    @BeforeEach
    void setUp() {
        department = new Department();
        department.setId(1L);
        department.setName("IT Department");

        requestDto = new DepartmentRequestDto();
        requestDto.setName("IT Department");
    }

    @Test
    void createDepartment_Success() {
        when(departmentRepository.save(any(Department.class))).thenReturn(department);

        DepartmentResponseDto responseDto = departmentService.createDepartment(requestDto);

        assertNotNull(responseDto);
        assertEquals("IT Department", responseDto.getName());
        verify(departmentRepository, times(1)).save(any(Department.class));
    }

    @Test
    void getDepartmentById_Success() {
        when(departmentRepository.findById(1L)).thenReturn(Optional.of(department));

        DepartmentResponseDto responseDto = departmentService.getDepartmentById(1L);

        assertNotNull(responseDto);
        assertEquals(1L, responseDto.getId());
        assertEquals("IT Department", responseDto.getName());
    }
}
