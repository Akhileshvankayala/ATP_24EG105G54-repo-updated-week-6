import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./components/RootLayout";
import Home from "./components/Home";

/**
 * Main application component that sets up the routing logic.
 * We're using createBrowserRouter for modern data-driven routing.
 */
function App() {
  // Define the route structure
  const routerObj = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        // Default route renders the Home component
        { path: "", element: <Home /> },
      ],
    },
  ]);

  // Provide the router to the rest of the application
  return <RouterProvider router={routerObj} />;
}

export default App;