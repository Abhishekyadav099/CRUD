import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import HomePage from './HomePage';

describe('HomePage', () => {
  it('renders homepage correctly', () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    expect(screen.getByText('Company Management Dashboard')).toBeInTheDocument();
    
    const employeesLink = screen.getByRole('link', { name: 'Manage Employees' });
    expect(employeesLink).toBeInTheDocument();
    expect(employeesLink).toHaveAttribute('href', '/employees');

    const departmentsLink = screen.getByRole('link', { name: 'Manage Departments' });
    expect(departmentsLink).toBeInTheDocument();
    expect(departmentsLink).toHaveAttribute('href', '/departments');
  });
});
