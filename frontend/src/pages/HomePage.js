import { Link } from "react-router-dom";

function HomePage() {
  return (
    <section className="bg-gradient-to-r from-blue-800 via-teal-700 to-green-600 text-white p-8 md:p-12 rounded-2xl shadow-xl animate-rise">
      <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Company Management Dashboard</h1>
      <p className="text-xl mt-4 mb-8 font-light text-blue-50">
        Manage departments and employees from one clean workspace connected to a Spring Boot REST API.
      </p>
      <div className="flex flex-wrap gap-4">
        <Link to="/employees" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg shadow transition-colors no-underline">
          Manage Employees
        </Link>
        <Link to="/departments" className="bg-transparent hover:bg-white text-white hover:text-teal-800 border-2 border-white font-medium py-3 px-6 rounded-lg transition-colors no-underline">
          Manage Departments
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
