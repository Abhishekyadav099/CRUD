import { NavLink, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import HomePage from "./pages/HomePage";
import EmployeesPage from "./pages/EmployeesPage";
import DepartmentsPage from "./pages/DepartmentsPage";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-gradient-to-r from-teal-600 to-blue-700 shadow-lg px-4 py-3 text-white">
        <div className="container mx-auto flex flex-wrap items-center justify-between">
          <NavLink className="text-xl font-bold tracking-wide text-white no-underline hover:text-gray-200" to="/">
            Company Management
          </NavLink>
          {/* Note: Tailwind requires custom JS for collapse or we just use a simple flex layout for now */}
          <div className="flex space-x-4 mt-3 sm:mt-0">
            <NavLink 
              className={({ isActive }) => 
                `px-3 py-2 rounded-md font-medium no-underline transition-colors ${isActive ? 'bg-white/20 text-white' : 'text-gray-100 hover:bg-white/10 hover:text-white'}`
              } 
              to="/"
            >
              Home
            </NavLink>
            <NavLink 
              className={({ isActive }) => 
                `px-3 py-2 rounded-md font-medium no-underline transition-colors ${isActive ? 'bg-white/20 text-white' : 'text-gray-100 hover:bg-white/10 hover:text-white'}`
              } 
              to="/employees"
            >
              Employees
            </NavLink>
            <NavLink 
              className={({ isActive }) => 
                `px-3 py-2 rounded-md font-medium no-underline transition-colors ${isActive ? 'bg-white/20 text-white' : 'text-gray-100 hover:bg-white/10 hover:text-white'}`
              } 
              to="/departments"
            >
              Departments
            </NavLink>
          </div>
        </div>
      </nav>

      <main className="container mx-auto flex-grow py-8 px-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/employees" element={<EmployeesPage />} />
          <Route path="/departments" element={<DepartmentsPage />} />
        </Routes>
      </main>

      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  );
}

export default App;
