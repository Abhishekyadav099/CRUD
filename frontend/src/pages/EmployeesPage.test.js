import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import EmployeesPage from './EmployeesPage';
import departmentService from '../services/departmentService';
import employeeService from '../services/employeeService';
import { toast } from 'react-toastify';

jest.mock('../services/departmentService');
jest.mock('../services/employeeService');
jest.mock('react-toastify', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  }
}));

describe('EmployeesPage', () => {
  const mockDepartments = [{ id: 1, name: 'HR' }];
  const mockEmployees = {
    content: [{ id: 1, address: '123 St', pin: '12345', email: 'test@example.com', contact: '1234567890', departmentName: 'HR' }],
    page: 0,
    totalPages: 1
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('loads and renders departments and employees', async () => {
    departmentService.getAll.mockResolvedValue(mockDepartments);
    employeeService.getAll.mockResolvedValue(mockEmployees);

    render(<EmployeesPage />);

    await waitFor(() => {
      expect(departmentService.getAll).toHaveBeenCalled();
      expect(employeeService.getAll).toHaveBeenCalledWith({ page: 0, size: 5, search: '' });
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
    });
  });

  it('handles search submission', async () => {
    departmentService.getAll.mockResolvedValue(mockDepartments);
    employeeService.getAll.mockResolvedValue(mockEmployees);

    render(<EmployeesPage />);

    const searchInput = screen.getByPlaceholderText('Search by email or address');
    fireEvent.change(searchInput, { target: { value: 'test' } });
    
    const searchButton = screen.getByRole('button', { name: 'Search' });
    fireEvent.click(searchButton);

    await waitFor(() => {
      expect(employeeService.getAll).toHaveBeenCalledWith({ page: 0, size: 5, search: 'test' });
    });
  });

  it('toggles employee form visibility', async () => {
    departmentService.getAll.mockResolvedValue(mockDepartments);
    employeeService.getAll.mockResolvedValue(mockEmployees);

    render(<EmployeesPage />);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Add Employee' })).not.toBeDisabled();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Add Employee' }));

    expect(screen.getByText('Close Form')).toBeInTheDocument();
    // Assuming EmployeeForm has 'Add Employee' heading
    const headings = screen.getAllByText('Add Employee');
    expect(headings.length).toBeGreaterThan(0);
  });

  it('deletes an employee', async () => {
    departmentService.getAll.mockResolvedValue(mockDepartments);
    employeeService.getAll.mockResolvedValue(mockEmployees);
    employeeService.remove.mockResolvedValue({});
    window.confirm = jest.fn().mockReturnValue(true);

    render(<EmployeesPage />);

    await waitFor(() => {
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
    });

    const deleteButton = screen.getByRole('button', { name: 'Delete' });
    fireEvent.click(deleteButton);

    expect(window.confirm).toHaveBeenCalledWith("Delete employee with email 'test@example.com'?");
    await waitFor(() => {
      expect(employeeService.remove).toHaveBeenCalledWith(1);
      expect(toast.success).toHaveBeenCalledWith('Employee deleted successfully');
    });
  });

  it('handles error when loading data fails', async () => {
    departmentService.getAll.mockRejectedValue(new Error('Failed mapping'));
    employeeService.getAll.mockResolvedValue(mockEmployees);

    render(<EmployeesPage />);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Failed to initialize employee data');
    });
  });
});
