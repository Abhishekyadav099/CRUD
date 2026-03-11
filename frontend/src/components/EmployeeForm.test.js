import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import EmployeeForm from './EmployeeForm';

describe('EmployeeForm Component', () => {
  const mockDepartments = [
    { id: 1, name: 'HR' },
    { id: 2, name: 'Engineering' }
  ];

  it('renders correctly for create', () => {
    render(<EmployeeForm departments={mockDepartments} onSubmit={jest.fn()} onCancel={jest.fn()} submitting={false} />);
    expect(screen.getByText('Add Employee')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Create' })).toBeInTheDocument();
  });

  it('renders correctly for update with initialData', () => {
    const initialData = { address: '123 St', pin: '12345', email: 'test@example.com', contact: '1234567890', departmentId: 1 };
    render(<EmployeeForm initialData={initialData} departments={mockDepartments} onSubmit={jest.fn()} onCancel={jest.fn()} submitting={false} />);
    expect(screen.getByText('Update Employee')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Update' })).toBeInTheDocument();
    expect(screen.getByDisplayValue('123 St')).toBeInTheDocument();
    expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument();
  });

  it('validates required fields on submit', () => {
    const onSubmitMock = jest.fn();
    render(<EmployeeForm departments={mockDepartments} onSubmit={onSubmitMock} onCancel={jest.fn()} submitting={false} />);
    
    fireEvent.click(screen.getByRole('button', { name: 'Create' }));

    expect(screen.getByText('Address is required')).toBeInTheDocument();
    expect(screen.getByText('Pin is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Contact is required')).toBeInTheDocument();
    expect(screen.getByText('Department is required')).toBeInTheDocument();
    expect(onSubmitMock).not.toHaveBeenCalled();
  });

  it('validates email and contact format', () => {
    const { container } = render(<EmployeeForm departments={mockDepartments} onSubmit={jest.fn()} onCancel={jest.fn()} submitting={false} />);
    
    fireEvent.change(container.querySelector('input[name="email"]'), { target: { name: 'email', value: 'invalid-email' } });
    fireEvent.change(container.querySelector('input[name="contact"]'), { target: { name: 'contact', value: '123' } });
    
    fireEvent.click(screen.getByRole('button', { name: 'Create' }));
    
    expect(screen.getByText('Enter a valid email address')).toBeInTheDocument();
    expect(screen.getByText('Contact must be exactly 10 digits')).toBeInTheDocument();
  });

  it('submits form when validation passes', () => {
    const onSubmitMock = jest.fn();
    const { container } = render(<EmployeeForm departments={mockDepartments} onSubmit={onSubmitMock} onCancel={jest.fn()} submitting={false} />);

    fireEvent.change(container.querySelector('input[name="address"]'), { target: { name: 'address', value: '123 St' } });
    fireEvent.change(container.querySelector('input[name="pin"]'), { target: { name: 'pin', value: '12345' } });
    fireEvent.change(container.querySelector('input[name="email"]'), { target: { name: 'email', value: 'test@example.com' } });
    fireEvent.change(container.querySelector('input[name="contact"]'), { target: { name: 'contact', value: '1234567890' } });
    fireEvent.change(container.querySelector('select[name="departmentId"]'), { target: { name: 'departmentId', value: '1' } });

    fireEvent.click(screen.getByRole('button', { name: 'Create' }));

    expect(onSubmitMock).toHaveBeenCalledWith({
      address: '123 St',
      pin: '12345',
      email: 'test@example.com',
      contact: '1234567890',
      departmentId: 1
    });
  });

  it('calls onCancel when cancel button is clicked', () => {
    const onCancelMock = jest.fn();
    render(<EmployeeForm departments={mockDepartments} onSubmit={jest.fn()} onCancel={onCancelMock} submitting={false} />);
    
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancelMock).toHaveBeenCalled();
  });

  it('disables submit button and shows Savings... when submitting', () => {
    render(<EmployeeForm departments={mockDepartments} onSubmit={jest.fn()} onCancel={jest.fn()} submitting={true} />);
    expect(screen.getByRole('button', { name: 'Saving...' })).toBeDisabled();
  });
});
