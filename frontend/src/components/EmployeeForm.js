import { useEffect, useState } from "react";

const INITIAL_STATE = {
  address: "",
  pin: "",
  email: "",
  contact: "",
  departmentId: ""
};

function EmployeeForm({ initialData, departments, onSubmit, onCancel, submitting }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        address: initialData.address || "",
        pin: initialData.pin || "",
        email: initialData.email || "",
        contact: initialData.contact || "",
        departmentId: String(initialData.departmentId || "")
      });
    } else {
      setFormData(INITIAL_STATE);
    }
    setErrors({});
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.address.trim()) nextErrors.address = "Address is required";
    if (!formData.pin.trim()) nextErrors.pin = "Pin is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }

    const contactRegex = /^[0-9]{10}$/;
    if (!formData.contact.trim()) {
      nextErrors.contact = "Contact is required";
    } else if (!contactRegex.test(formData.contact.trim())) {
      nextErrors.contact = "Contact must be exactly 10 digits";
    }

    if (!formData.departmentId) nextErrors.departmentId = "Department is required";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit({
      address: formData.address.trim(),
      pin: formData.pin.trim(),
      email: formData.email.trim(),
      contact: formData.contact.trim(),
      departmentId: Number(formData.departmentId)
    });
  };

  return (
    <div className="card shadow-sm border-0 mb-4 animate-rise">
      <div className="card-body">
        <h5 className="card-title mb-3">{initialData ? "Update Employee" : "Add Employee"}</h5>

        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Address</label>
              <input
                name="address"
                className={`form-control ${errors.address ? "is-invalid" : ""}`}
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && <div className="invalid-feedback">{errors.address}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Pin</label>
              <input
                name="pin"
                className={`form-control ${errors.pin ? "is-invalid" : ""}`}
                value={formData.pin}
                onChange={handleChange}
              />
              {errors.pin && <div className="invalid-feedback">{errors.pin}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                name="email"
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Contact</label>
              <input
                name="contact"
                className={`form-control ${errors.contact ? "is-invalid" : ""}`}
                value={formData.contact}
                onChange={handleChange}
              />
              {errors.contact && <div className="invalid-feedback">{errors.contact}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Department</label>
              <select
                name="departmentId"
                className={`form-select ${errors.departmentId ? "is-invalid" : ""}`}
                value={formData.departmentId}
                onChange={handleChange}
              >
                <option value="">Select department</option>
                {departments.map((department) => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
              {errors.departmentId && <div className="invalid-feedback">{errors.departmentId}</div>}
            </div>
          </div>

          <div className="d-flex gap-2 mt-4">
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

export default EmployeeForm;
