import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";
import departmentService from "../services/departmentService";
import employeeService from "../services/employeeService";

function EmployeesPage() {
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadDepartments = async () => {
    const data = await departmentService.getAll();
    setDepartments(data);
  };

  const loadEmployees = async (currentPage = page, currentSearch = search) => {
    try {
      setLoading(true);
      const data = await employeeService.getAll({
        page: currentPage,
        size,
        search: currentSearch
      });
      setEmployees(data.content || []);
      setPage(data.page || 0);
      setTotalPages(data.totalPages || 0);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      try {
        await loadDepartments();
        await loadEmployees(0, "");
      } catch (error) {
        toast.error(error?.response?.data?.message || "Failed to initialize employee data");
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async (payload) => {
    try {
      setSubmitting(true);
      if (editingEmployee) {
        await employeeService.update(editingEmployee.id, payload);
        toast.success("Employee updated successfully");
      } else {
        await employeeService.create(payload);
        toast.success("Employee created successfully");
      }
      setShowForm(false);
      setEditingEmployee(null);
      await loadEmployees(page, search);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to save employee");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (employee) => {
    const confirmed = window.confirm(`Delete employee with email '${employee.email}'?`);
    if (!confirmed) return;

    try {
      await employeeService.remove(employee.id);
      toast.success("Employee deleted successfully");
      await loadEmployees(page, search);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete employee");
    }
  };

  const handleSearchSubmit = async (event) => {
    event.preventDefault();
    await loadEmployees(0, search);
  };

  return (
    <section>
      <div className="flex flex-wrap justify-between items-center mb-6 gap-2">
        <h2 className="text-2xl font-bold text-gray-800 m-0">Employee Management</h2>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => {
            setEditingEmployee(null);
            setShowForm((prev) => !prev);
          }}
          disabled={departments.length === 0}
          title={departments.length === 0 ? "Create a department first" : "Add Employee"}
        >
          {showForm ? "Close Form" : "Add Employee"}
        </button>
      </div>

      <form className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 animate-fade" onSubmit={handleSearchSubmit}>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="w-full md:w-2/3">
            <input
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
              placeholder="Search by email or address"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="w-full md:w-1/3 flex gap-2">
            <button type="submit" className="flex-1 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-2 px-4 rounded-lg transition-colors">
              Search
            </button>
            <button
              type="button"
              className="flex-1 bg-white border-2 border-gray-400 text-gray-600 hover:bg-gray-50 font-medium py-2 px-4 rounded-lg transition-colors"
              onClick={async () => {
                setSearch("");
                await loadEmployees(0, "");
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </form>

      {showForm && (
        <EmployeeForm
          initialData={editingEmployee}
          departments={departments}
          onSubmit={handleSave}
          onCancel={() => {
            setEditingEmployee(null);
            setShowForm(false);
          }}
          submitting={submitting}
        />
      )}

      <EmployeeList
        employees={employees}
        loading={loading}
        page={page}
        totalPages={totalPages}
        onPageChange={(nextPage) => loadEmployees(nextPage, search)}
        onEdit={(employee) => {
          setEditingEmployee(employee);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />
    </section>
  );
}

export default EmployeesPage;
