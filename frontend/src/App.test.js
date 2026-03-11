import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

test('renders company management navigation links', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  
  const homeLink = screen.getAllByText(/Home/i)[0];
  expect(homeLink).toBeInTheDocument();
  
  const employeesLink = screen.getAllByText(/Employees/i)[0];
  expect(employeesLink).toBeInTheDocument();

  const departmentsLink = screen.getAllByText(/Departments/i)[0];
  expect(departmentsLink).toBeInTheDocument();
});
