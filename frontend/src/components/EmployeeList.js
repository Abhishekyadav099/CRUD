function EmployeeList({ employees, loading, page, totalPages, onPageChange, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm border-0 animate-fade">
      <div className="card-body table-responsive">
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Loading"></div>
          </div>
        ) : (
          <>
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Address</th>
                  <th>Pin</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Department</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center text-muted py-4">
                      No employees found.
                    </td>
                  </tr>
                ) : (
                  employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.id}</td>
                      <td>{employee.address}</td>
                      <td>{employee.pin}</td>
                      <td>{employee.email}</td>
                      <td>{employee.contact}</td>
                      <td>{employee.departmentName}</td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(employee)}>
                          Edit
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(employee)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <span className="text-muted small">
                Page {totalPages === 0 ? 0 : page + 1} of {totalPages}
              </span>
              <div className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-outline-secondary"
                  disabled={page === 0}
                  onClick={() => onPageChange(page - 1)}
                >
                  Previous
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary"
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
