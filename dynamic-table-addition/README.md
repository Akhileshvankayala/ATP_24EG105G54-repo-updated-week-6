# Dynamic Table Addition

This project showcases a React application where users can fill out a registration form, and the submitted data is dynamically added to a table on the same page. It uses **React Hook Form** for validation and state management for the table data.

## Project Structure

- **src/App.jsx**: The main component that orchestrates the layout, including the Navbar, main content (FormTask), and Footer.
- **src/FormTask.jsx**: The core component containing the registration form and the dynamic results table. It includes:
  - Form validation for username (required, length checks).
  - Email validation.
  - Date of birth handling.
  - Dynamic state updates to the table list.
- **src/NavBar.jsx**: A clean navigation header.
- **src/Footer.jsx**: A simple footer with dynamic year display.
- **Other Demo Files**: The project includes several other components (like `APIDemo`, `Counter`, `UsersList`) which serve as additional learning examples for various React concepts.

## Key Features

- **Real-time Updates**: Data appears in the table immediately after a successful form submission.
- **Form Validation**: Uses `react-hook-form` to provide instant feedback and prevent invalid submissions.
- **Responsive Design**: Styled with Tailwind CSS for a modern and accessible interface.
