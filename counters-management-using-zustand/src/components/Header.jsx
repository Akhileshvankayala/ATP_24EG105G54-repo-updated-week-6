import { NavLink } from "react-router";

/**
 * Header component providing navigation links.
 * Uses NavLink to highlight the active route.
 */
function Header() {
  return (
    <nav className="flex justify-end text-3xl p-7 bg-gray-400 text-white gap-6">
      {/* Home link */}
      <NavLink 
        to="" 
        className={({ isActive }) => (isActive ? "text-yellow-400" : "")}
      >
        Home
      </NavLink>

      {/* Placeholder links for future features */}
      <NavLink 
        to="create-emp" 
        className={({ isActive }) => (isActive ? "text-yellow-400" : "")}
      >
        CreateEmp
      </NavLink>

      <NavLink 
        to="list" 
        className={({ isActive }) => (isActive ? "text-yellow-400" : "")}
      >
        Employees
      </NavLink>
    </nav>
  );
}

export default Header;