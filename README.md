# Company Management CRUD Application

Production-ready full-stack CRUD web application using React frontend and Spring Boot backend with MySQL.

## Tech Stack

- Frontend: React 18, Axios, React Router, Bootstrap, React Toastify
- Backend: Spring Boot 3, Spring Web, Spring Data JPA, Hibernate, Validation, Lombok
- Database: MySQL
- Architecture: REST API with MVC pattern and DTO-based API contracts

## Project Structure

```text
Crud/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/company/management/
│       │   ├── CompanyManagementApplication.java
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── exception/
│       │   ├── model/
│       │   ├── repository/
│       │   └── service/
│       └── resources/
│           └── application.properties
├── frontend/
│   ├── package.json
│   ├── public/index.html
│   └── src/
│       ├── components/
│       │   ├── EmployeeList.js
│       │   ├── EmployeeForm.js
│       │   ├── DepartmentList.js
│       │   └── DepartmentForm.js
│       ├── pages/
│       ├── services/
│       │   ├── employeeService.js
│       │   ├── departmentService.js
│       │   └── api.js
│       ├── App.js
│       ├── index.js
│       └── styles.css
└── database/
    └── schema.sql
```

## Database Setup

1. Ensure MySQL server is running.
2. Execute script:

```sql
SOURCE database/schema.sql;
```

Database name:
- `company_management`

> Spring Boot is also configured with `createDatabaseIfNotExist=true` and `ddl-auto=update` for convenience.

## Backend Setup (Spring Boot)

### 1. Configure MySQL credentials
Update `backend/src/main/resources/application.properties`:

- `spring.datasource.username`
- `spring.datasource.password`

### 2. Run backend (standard)

```bash
cd backend
mvn spring-boot:run
```

### 3. Run backend (Windows fallback if `mvn` is not recognized)

If `mvn` or `java` is not available in PATH, use the local toolchain commands below.

```powershell
cd c:\Users\shiva\OneDrive\Desktop\Crud\backend
$env:JAVA_HOME="C:\Program Files\Eclipse Adoptium\jdk-17.0.18.8-hotspot"
$env:Path="c:\Users\shiva\OneDrive\Desktop\Crud\tools\apache-maven-3.9.9\bin;$env:JAVA_HOME\bin;" + $env:Path
mvn spring-boot:run
```

Backend runs on:
- `http://localhost:8080`

## Frontend Setup (React)

### 1. Optional environment variable
Copy `.env.example` to `.env` and change API base URL if needed.

Example:

```env
REACT_APP_API_BASE_URL=http://localhost:8080/api
```

### 2. Install and run

```bash
cd frontend
npm install
npm start
```

Frontend runs on:
- `http://localhost:3000`

## Start Full Project (Backend + Frontend)

Open two terminals:

1. Terminal 1 (backend)

```powershell
cd c:\Users\shiva\OneDrive\Desktop\Crud\backend
mvn spring-boot:run
```

If `mvn` fails, use the fallback block from Backend Setup step 3.

2. Terminal 2 (frontend)

```powershell
cd c:\Users\shiva\OneDrive\Desktop\Crud\frontend
npm install
npm start
```

Application URLs:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080`

## Implemented Backend APIs

### Department
- `POST /api/departments`
- `GET /api/departments`
- `GET /api/departments/{id}`
- `PUT /api/departments/{id}`
- `DELETE /api/departments/{id}`

### Employee
- `POST /api/employees`
- `GET /api/employees?search=&page=0&size=10`
- `GET /api/employees/{id}`
- `PUT /api/employees/{id}`
- `DELETE /api/employees/{id}`

## Functional Features

- Department CRUD
- Employee CRUD
- One-to-many mapping (Department -> Employees)
- DTO-based request/response
- Global exception handling with structured error payloads
- CORS enabled for `http://localhost:3000`
- Validation:
  - Required fields
  - Email format validation
  - Contact number 10-digit validation
- Employee listing with:
  - Search (email/address)
  - Pagination
  - Loading spinner
  - Toast notifications
  - Delete confirmation prompt

## Notes

- Employee search is implemented for `email` and `address` based on the provided database fields.
- Department delete is blocked if employees are assigned.
