package com.company.management.repository;

import com.company.management.model.Employee;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByEmailContainingIgnoreCaseOrAddressContainingIgnoreCase(String email, String address);

    boolean existsByDepartmentId(Long departmentId);
}
