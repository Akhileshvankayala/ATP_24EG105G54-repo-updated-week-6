# Employee Management System (Full Stack)

This is a full-stack React application designed to manage employee records. It features a modern React frontend and a robust Node.js/Express backend with MongoDB as the database.

## Project Architecture

The project is divided into two main parts:

### 1. Frontend (`/src`)
- **App.jsx**: Manages routing and layout.
- **components/**:
  - **CreateEmp.jsx**: Form to add new employees.
  - **ListOfEmp.jsx**: Table view of all employees with options to edit or delete.
  - **EditEmployee.jsx**: Interface to update existing employee data.
  - **Home.jsx**: Landing page of the application.
  - **Header.jsx**: Navigation bar.
  - **RootLayout.jsx**: Main structure wrapper.
- **stores/**: State management logic (if applicable).
- **contexts/**: React Context API usage for shared state.

### 2. Backend (`/backend`)
- **server.js**: Express server configuration and database connection.
- **APIs/employeeApi.js**: REST API endpoints for Employee CRUD operations.
- **models/employeeModel.js**: Mongoose schema definition.

## Key Features

- **Full CRUD Operations**: Create, Read, Update, and Delete employee records.
- **Form Validation**: Client-side validation using `react-hook-form` and server-side validation using Mongoose schemas.
- **Responsive UI**: Styled with Tailwind CSS for a professional look and feel.
- **Real-time Feedback**: Loading states and error handling for a smooth user experience.

## Getting Started

1. **Backend**:
   - Navigate to `backend/`
   - Run `npm install`
   - Run `node server.js`
2. **Frontend**:
   - Navigate to the root folder (or the frontend folder if separated)
   - Run `npm install`
   - Run `npm run dev`