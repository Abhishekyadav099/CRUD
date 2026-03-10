function DepartmentList({ departments, onEdit, onDelete, loading }) {
  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status" aria-label="Loading"></div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm border-0 animate-fade">
      <div className="card-body table-responsive">
        <table className="table align-middle mb-0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center text-muted py-4">
                  No departments found.
                </td>
              </tr>
            ) : (
              departments.map((department) => (
                <tr key={department.id}>
                  <td>{department.id}</td>
                  <td>{department.name}</td>
                  <td className="text-end">
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(department)}>
                      Edit
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(department)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DepartmentList;
