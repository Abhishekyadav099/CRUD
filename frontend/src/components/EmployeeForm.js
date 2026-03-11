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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 p-6 animate-rise">
      <h5 className="text-xl font-bold text-gray-800 mb-6">{initialData ? "Update Employee" : "Add Employee"}</h5>

      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
            <input
              name="address"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                errors.address 
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50" 
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }`}
              value={formData.address}
              onChange={handleChange}
            />
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Pin</label>
            <input
              name="pin"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                errors.pin 
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50" 
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }`}
              value={formData.pin}
              onChange={handleChange}
            />
            {errors.pin && <p className="mt-1 text-sm text-red-600">{errors.pin}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              name="email"
              type="email"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                errors.email 
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50" 
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }`}
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
            <input
              name="contact"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
                errors.contact 
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50" 
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }`}
              value={formData.contact}
              onChange={handleChange}
            />
            {errors.contact && <p className="mt-1 text-sm text-red-600">{errors.contact}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select
              name="departmentId"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors bg-white ${
                errors.departmentId 
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50" 
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }`}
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
            {errors.departmentId && <p className="mt-1 text-sm text-red-600">{errors.departmentId}</p>}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button 
            type="submit" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-6 rounded shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
            disabled={submitting}
          >
            {submitting ? "Saving..." : initialData ? "Update" : "Create"}
          </button>
          <button 
            type="button" 
            className="bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-4 focus:outline-none focus:ring-gray-200 font-medium rounded py-2 px-6 transition-colors" 
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
