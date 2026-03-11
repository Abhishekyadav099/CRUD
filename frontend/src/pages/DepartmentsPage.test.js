import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import DepartmentsPage from './DepartmentsPage';
import departmentService from '../services/departmentService';
import { toast } from 'react-toastify';

jest.mock('../services/departmentService');
jest.mock('react-toastify', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn(),
  }
}));

describe('DepartmentsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('loads and renders departments', async () => {
    const mockDepartments = [{ id: 1, name: 'HR' }];
    departmentService.getAll.mockResolvedValue(mockDepartments);

    render(<DepartmentsPage />);

    expect(departmentService.getAll).toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.getByText('HR')).toBeInTheDocument();
    });
  });

  it('handles error when loading departments fails', async () => {
    departmentService.getAll.mockRejectedValue(new Error('Failed to load'));

    render(<DepartmentsPage />);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith('Failed to load departments');
    });
  });

  it('toggles form visibility', async () => {
    departmentService.getAll.mockResolvedValue([]);
    render(<DepartmentsPage />);

    const addButton = screen.getByRole('button', { name: 'Add Department' });
    fireEvent.click(addButton);

    expect(screen.getByText('Close Form')).toBeInTheDocument();
    // Assuming DepartmentForm renders 'Add Department' as a heading
    const formHeading = screen.getAllByText('Add Department');
    expect(formHeading.length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: 'Close Form' }));
    expect(screen.getByRole('button', { name: 'Add Department' })).toBeInTheDocument();
  });

  it('deletes a department', async () => {
    const mockDepartments = [{ id: 1, name: 'HR' }];
    departmentService.getAll.mockResolvedValue(mockDepartments);
    departmentService.remove.mockResolvedValue({});
    window.confirm = jest.fn().mockReturnValue(true);

    render(<DepartmentsPage />);

    await waitFor(() => {
      expect(screen.getByText('HR')).toBeInTheDocument();
    });

    const deleteButton = screen.getByRole('button', { name: 'Delete' });
    fireEvent.click(deleteButton);

    expect(window.confirm).toHaveBeenCalledWith("Delete department 'HR'?");
    await waitFor(() => {
      expect(departmentService.remove).toHaveBeenCalledWith(1);
      expect(toast.success).toHaveBeenCalledWith('Department deleted successfully');
    });
  });
});
