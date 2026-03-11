import { render, screen, fireEvent } from '@testing-library/react';
import DepartmentForm from './DepartmentForm';

describe('DepartmentForm Component', () => {
  test('renders form with correct title for new department', () => {
    render(<DepartmentForm onSubmit={jest.fn()} onCancel={jest.fn()} submitting={false} />);
    expect(screen.getByText('Add Department')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter department name')).toBeInTheDocument();
  });

  test('validates form correctly', () => {
    const mockSubmit = jest.fn();
    render(<DepartmentForm onSubmit={mockSubmit} onCancel={jest.fn()} submitting={false} />);
    
    // submit without entering name
    fireEvent.click(screen.getByText('Create'));
    
    expect(screen.getByText('Department name is required')).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  test('calls onSubmit with correct data', () => {
    const mockSubmit = jest.fn();
    render(<DepartmentForm onSubmit={mockSubmit} onCancel={jest.fn()} submitting={false} />);
    
    const input = screen.getByPlaceholderText('Enter department name');
    fireEvent.change(input, { target: { value: 'IT Department' } });
    
    fireEvent.click(screen.getByText('Create'));
    
    expect(mockSubmit).toHaveBeenCalledWith({ name: 'IT Department' });
  });
});
