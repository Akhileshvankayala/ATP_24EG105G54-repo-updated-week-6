/**
 * Footer component for the bottom of the page.
 */
function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-8 mt-auto text-center border-t border-gray-700">
      <p className="text-gray-400">
        &copy; {new Date().getFullYear()} Dynamic Table Project. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;