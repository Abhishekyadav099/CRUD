import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DepartmentList from './DepartmentList';

describe('DepartmentList Component', () => {
  const mockDepartments = [
    { id: 1, name: 'HR' },
    { id: 2, name: 'Engineering' }
  ];

  it('renders loading spinner when loading is true', () => {
    render(<DepartmentList departments={[]} loading={true} onEdit={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('renders empty state when no departments are provided', () => {
    render(<DepartmentList departments={[]} loading={false} onEdit={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByText('No departments found.')).toBeInTheDocument();
  });

  it('renders department table with data', () => {
    render(<DepartmentList departments={mockDepartments} loading={false} onEdit={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByText('HR')).toBeInTheDocument();
    expect(screen.getByText('Engineering')).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(3); // 1 header + 2 data rows
  });

  it('calls onEdit when edit button is clicked', () => {
    const onEditMock = jest.fn();
    render(<DepartmentList departments={mockDepartments} loading={false} onEdit={onEditMock} onDelete={jest.fn()} />);
    
    const editButtons = screen.getAllByRole('button', { name: /Edit/i });
    fireEvent.click(editButtons[0]);
    
    expect(onEditMock).toHaveBeenCalledWith(mockDepartments[0]);
  });

  it('calls onDelete when delete button is clicked', () => {
    const onDeleteMock = jest.fn();
    render(<DepartmentList departments={mockDepartments} loading={false} onEdit={jest.fn()} onDelete={onDeleteMock} />);
    
    const deleteButtons = screen.getAllByRole('button', { name: /Delete/i });
    fireEvent.click(deleteButtons[1]);
    
    expect(onDeleteMock).toHaveBeenCalledWith(mockDepartments[1]);
  });
});
