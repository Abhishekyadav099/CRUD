package com.company.management.service;

import com.company.management.dto.EmployeeRequestDto;
import com.company.management.dto.EmployeeResponseDto;
import com.company.management.dto.PagedResponseDto;

public interface EmployeeService {

    EmployeeResponseDto createEmployee(EmployeeRequestDto requestDto);

    PagedResponseDto<EmployeeResponseDto> getAllEmployees(String search, int page, int size);

    EmployeeResponseDto getEmployeeById(Long id);

    EmployeeResponseDto updateEmployee(Long id, EmployeeRequestDto requestDto);

    void deleteEmployee(Long id);
}
