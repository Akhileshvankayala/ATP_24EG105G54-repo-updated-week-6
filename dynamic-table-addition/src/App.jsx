import UsersList from "./UsersList";
import NavBar from "./NavBar";
import Footer from "./Footer";
import Counter from "./Counter";
import TestRefTypes from "./TestRefTypes";
import APIDemo from "./APIDemo";
import FormDemo from "./FormDemo";
import FormTask from "./FormTask";

/**
 * Main App component for the Dynamic Table Addition project.
 * It serves as a container for various demonstration components.
 */
function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation bar at the top */}
      <NavBar />

      {/* Main content area */}
      <main className="flex-grow m-16">
        {/* 
          Below are several demo components. 
          Currently, FormTask is active, which shows how to add form data to a table dynamically.
        */}
        {/* <UsersList /> */}
        {/* <Counter /> */}
        {/* <TestRefTypes /> */}
        {/* <APIDemo /> */}
        {/* <FormDemo /> */}
        <FormTask />
      </main>

      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
}

export default App;