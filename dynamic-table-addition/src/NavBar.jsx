/**
 * NavBar component for navigation.
 */
function NavBar() {
  return (
    <nav className="bg-gray-800 text-white p-5 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">DynamicTable</h1>
      <ul className="flex gap-6">
        <li className="hover:text-blue-400 cursor-pointer transition-colors">Home</li>
        <li className="hover:text-blue-400 cursor-pointer transition-colors">About</li>
        <li className="hover:text-blue-400 cursor-pointer transition-colors">Contact</li>
      </ul>
    </nav>
  );
}

export default NavBar;