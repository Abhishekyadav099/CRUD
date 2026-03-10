import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="hero-panel p-4 p-md-5 rounded-4 animate-rise">
      <h1 className="display-6 fw-semibold">Company Management Dashboard</h1>
      <p className="lead mt-3 mb-4">
        Manage departments and employees from one clean workspace connected to a Spring Boot REST API.
      </p>
      <div className="d-flex flex-wrap gap-2">
        <Link to="/employees" className="btn btn-primary">
          Manage Employees
        </Link>
        <Link to="/departments" className="btn btn-outline-light">
          Manage Departments
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
