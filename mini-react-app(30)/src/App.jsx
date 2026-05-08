import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./components/RootLayout";
import Home from "./components/Home";
import CreateEmp from "./components/CreateEmp";
import ListOfEmps from "./components/ListOfEmp";
import Employee from './components/Employee';
import EditEmployee from './components/EditEmployee';

/**
 * Main application component for the Employee Management System.
 * Configures the router and defines all page routes.
 */
function App() {
  // Define the hierarchical route structure
  const routerObj = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />, // The shared layout for all pages
      children: [
        { 
          path: "", 
          element: <Home /> 
        },
        { 
          path: "create-emp", 
          element: <CreateEmp /> 
        },
        { 
          path: "list", 
          element: <ListOfEmps /> 
        },
        { 
          path: "employee", 
          element: <Employee /> 
        },
        { 
          path: "edit-emp", 
          element: <EditEmployee /> 
        }
      ],
    },
  ]);

  // Render the RouterProvider to enable navigation
  return <RouterProvider router={routerObj} />;
}

export default App;