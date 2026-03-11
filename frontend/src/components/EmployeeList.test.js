import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import EmployeeList from './EmployeeList';

describe('EmployeeList Component', () => {
  const mockEmployees = [
    { id: 1, address: '123 Main St', pin: '12345', email: 'john@example.com', contact: '1234567890', departmentName: 'HR' },
    { id: 2, address: '456 Oak St', pin: '67890', email: 'jane@example.com', contact: '0987654321', departmentName: 'IT' }
  ];

  it('renders loading spinner when loading is true', () => {
    const { container } = render(
      <EmployeeList employees={[]} loading={true} page={0} totalPages={0} onPageChange={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />
    );
    expect(container.querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('renders empty state when no employees are provided', () => {
    render(
      <EmployeeList employees={[]} loading={false} page={0} totalPages={0} onPageChange={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />
    );
    expect(screen.getByText('No employees found.')).toBeInTheDocument();
  });

  it('renders employee table with data', () => {
    render(
      <EmployeeList employees={mockEmployees} loading={false} page={0} totalPages={1} onPageChange={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />
    );
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
    expect(screen.getByText('jane@example.com')).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(3); // 1 header + 2 data
  });

  it('handles edit and delete actions', () => {
    const onEditMock = jest.fn();
    const onDeleteMock = jest.fn();
    
    render(
      <EmployeeList employees={mockEmployees} loading={false} page={0} totalPages={1} onPageChange={jest.fn()} onEdit={onEditMock} onDelete={onDeleteMock} />
    );
    
    const editButtons = screen.getAllByRole('button', { name: /Edit/i });
    fireEvent.click(editButtons[0]);
    expect(onEditMock).toHaveBeenCalledWith(mockEmployees[0]);

    const deleteButtons = screen.getAllByRole('button', { name: /Delete/i });
    fireEvent.click(deleteButtons[1]);
    expect(onDeleteMock).toHaveBeenCalledWith(mockEmployees[1]);
  });

  it('handles pagination correctly', () => {
    const onPageChangeMock = jest.fn();
    render(
      <EmployeeList employees={mockEmployees} loading={false} page={1} totalPages={3} onPageChange={onPageChangeMock} onEdit={jest.fn()} onDelete={jest.fn()} />
    );

    const prevButton = screen.getByRole('button', { name: /Previous/i });
    const nextButton = screen.getByRole('button', { name: /Next/i });

    expect(prevButton).not.toBeDisabled();
    expect(nextButton).not.toBeDisabled();

    fireEvent.click(prevButton);
    expect(onPageChangeMock).toHaveBeenCalledWith(0);

    fireEvent.click(nextButton);
    expect(onPageChangeMock).toHaveBeenCalledWith(2);
  });

  it('disables pagination buttons at boundaries', () => {
    const { rerender } = render(
      <EmployeeList employees={mockEmployees} loading={false} page={0} totalPages={1} onPageChange={jest.fn()} onEdit={jest.fn()} onDelete={jest.fn()} />
    );

    expect(screen.getByRole('button', { name: /Previous/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /Next/i })).toBeDisabled();
  });
});
