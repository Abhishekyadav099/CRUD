function EmployeeList({ employees, loading, page, totalPages, onPageChange, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden animate-fade">
      <div className="overflow-x-auto">
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="py-3 px-4 font-semibold text-sm text-gray-700">ID</th>
                  <th className="py-3 px-4 font-semibold text-sm text-gray-700">Address</th>
                  <th className="py-3 px-4 font-semibold text-sm text-gray-700">Pin</th>
                  <th className="py-3 px-4 font-semibold text-sm text-gray-700">Email</th>
                  <th className="py-3 px-4 font-semibold text-sm text-gray-700">Contact</th>
                  <th className="py-3 px-4 font-semibold text-sm text-gray-700">Department</th>
                  <th className="py-3 px-4 font-semibold text-sm text-gray-700 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500 italic">
                      No employees found.
                    </td>
                  </tr>
                ) : (
                  employees.map((employee) => (
                    <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 text-sm text-gray-800">{employee.id}</td>
                      <td className="py-3 px-4 text-sm text-gray-800">{employee.address}</td>
                      <td className="py-3 px-4 text-sm text-gray-800">{employee.pin}</td>
                      <td className="py-3 px-4 text-sm text-gray-800">{employee.email}</td>
                      <td className="py-3 px-4 text-sm text-gray-800">{employee.contact}</td>
                      <td className="py-3 px-4 text-sm text-gray-800 font-medium text-blue-800 bg-blue-50 rounded inline-block mt-2 ml-4">{employee.departmentName}</td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button 
                          className="inline-flex items-center px-3 py-1.5 border border-blue-600 text-blue-600 hover:bg-blue-50 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded text-xs transition-colors" 
                          onClick={() => onEdit(employee)}
                        >
                          Edit
                        </button>
                        <button 
                          className="inline-flex items-center px-3 py-1.5 border border-red-600 text-red-600 hover:bg-red-50 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded text-xs transition-colors" 
                          onClick={() => onDelete(employee)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="flex justify-between items-center p-4 border-t border-gray-100 bg-gray-50">
              <span className="text-sm text-gray-600">
                Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
              </span>
              <div className="flex gap-2">
                <button
                  className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium rounded py-1.5 px-3 text-sm transition-colors"
                  disabled={page === 0}
                  onClick={() => onPageChange(page - 1)}
                >
                  Previous
                </button>
                <button
                  className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium rounded py-1.5 px-3 text-sm transition-colors"
                  disabled={totalPages === 0 || page + 1 >= totalPages}
                  onClick={() => onPageChange(page + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default EmployeeList;
