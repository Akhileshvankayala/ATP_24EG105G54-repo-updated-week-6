# Employee Management System - Backend

This is the server-side component of the Employee Management System, built using **Node.js**, **Express**, and **MongoDB**. It provides a RESTful API for performing CRUD operations on employee records.

## Directory Structure

- **server.js**: The main entry point. It initializes the Express app, connects to MongoDB, and sets up global middleware and error handling.
- **APIs/**:
  - **employeeApi.js**: Contains the route definitions and controllers for employee operations (GET, POST, PUT, DELETE).
- **models/**:
  - **employeeModel.js**: Defines the Mongoose schema and model for employee data, including validation rules and indexing.
- **.env**: Environment configuration (Database URL, Port, etc.).
- **req.http**: A file for testing the API endpoints using REST clients like "REST Client" in VS Code.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employee-api/employee` | Fetch all employee records. |
| POST | `/employee-api/employee` | Create a new employee record. |
| PUT | `/employee-api/employee/:email` | Update an employee record by email. |
| DELETE | `/employee-api/employee/:email` | Delete an employee record by email. |

## Setup & Running

1. Ensure MongoDB is running on your system.
2. Update the `DB_URL` in the `.env` file if necessary.
3. Install dependencies: `npm install`
4. Start the server: `node server.js` or `npm run dev` (if configured).
