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
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 p-6 animate-rise">
      <h5 className="text-xl font-bold text-gray-800 mb-4">{initialData ? "Update Department" : "Add Department"}</h5>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-5">
          <label htmlFor="deptName" className="block text-sm font-medium text-gray-700 mb-1">
            Department Name
          </label>
          <input
            id="deptName"
            name="name"
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:outline-none transition-colors ${
              errors.name 
                ? "border-red-500 focus:ring-red-500 focus:border-red-500 bg-red-50" 
                : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
            }`}
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter department name"
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div className="flex gap-3">
          <button 
            type="submit" 
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
            disabled={submitting}
          >
            {submitting ? "Saving..." : initialData ? "Update" : "Create"}
          </button>
          <button 
            type="button" 
            className="bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-4 focus:outline-none focus:ring-gray-200 font-medium rounded py-2 px-4 transition-colors" 
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default DepartmentForm;
