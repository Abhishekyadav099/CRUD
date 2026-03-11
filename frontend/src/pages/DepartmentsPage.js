import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DepartmentForm from "../components/DepartmentForm";
import DepartmentList from "../components/DepartmentList";
import departmentService from "../services/departmentService";

function DepartmentsPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const data = await departmentService.getAll();
      setDepartments(data);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to load departments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleSave = async (payload) => {
    try {
      setSubmitting(true);
      if (editingDepartment) {
        await departmentService.update(editingDepartment.id, payload);
        toast.success("Department updated successfully");
      } else {
        await departmentService.create(payload);
        toast.success("Department created successfully");
      }
      setShowForm(false);
      setEditingDepartment(null);
      await loadDepartments();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to save department");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (department) => {
    const confirmed = window.confirm(`Delete department '${department.name}'?`);
    if (!confirmed) return;

    try {
      await departmentService.remove(department.id);
      toast.success("Department deleted successfully");
      await loadDepartments();
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete department");
    }
  };

  return (
    <section>
      <div className="flex flex-wrap justify-between items-center mb-6 gap-2">
        <h2 className="text-2xl font-bold text-gray-800 m-0">Department Management</h2>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded shadow transition-colors"
          onClick={() => {
            setEditingDepartment(null);
            setShowForm((prev) => !prev);
          }}
        >
          {showForm ? "Close Form" : "Add Department"}
        </button>
      </div>

      {showForm && (
        <DepartmentForm
          initialData={editingDepartment}
          onSubmit={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingDepartment(null);
          }}
          submitting={submitting}
        />
      )}

      <DepartmentList
        departments={departments}
        loading={loading}
        onEdit={(department) => {
          setEditingDepartment(department);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />
    </section>
  );
}

export default DepartmentsPage;
