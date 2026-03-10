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
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <h2 className="h4 m-0">Employee Management</h2>
        <button
          className="btn btn-primary"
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

      <form className="card border-0 shadow-sm p-3 mb-4 animate-fade" onSubmit={handleSearchSubmit}>
        <div className="row g-2 align-items-center">
          <div className="col-md-8">
            <input
              className="form-control"
              placeholder="Search by email or address"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          <div className="col-md-4 d-flex gap-2">
            <button type="submit" className="btn btn-outline-primary w-100">
              Search
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary w-100"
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
