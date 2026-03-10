import { useEffect, useState } from "react";

const INITIAL_STATE = { name: "" };

function DepartmentForm({ initialData, onSubmit, onCancel, submitting }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(initialData ? { name: initialData.name || "" } : INITIAL_STATE);
    setErrors({});
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Department name is required";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) {
      return;
    }
    onSubmit({ name: formData.name.trim() });
  };

  return (
    <div className="card shadow-sm border-0 mb-4 animate-rise">
      <div className="card-body">
        <h5 className="card-title mb-3">{initialData ? "Update Department" : "Add Department"}</h5>
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="deptName" className="form-label">
              Department Name
            </label>
            <input
              id="deptName"
              name="name"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter department name"
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? "Saving..." : initialData ? "Update" : "Create"}
            </button>
            <button type="button" className="btn btn-outline-secondary" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DepartmentForm;
