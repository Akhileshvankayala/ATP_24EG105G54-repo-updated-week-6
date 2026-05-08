import { Outlet } from 'react-router-dom';
import Header from './Header';

/**
 * RootLayout serves as the main wrapper for the application.
 * It includes a shared Header and a content area where child routes are rendered.
 */
function RootLayout() {
  return (
    <div>
      {/* Shared navigation header */}
      <Header />
      
      {/* Main content container where nested routes will appear */}
      <div className="min-h-screen bg-gray-300 mx-9 m-1">
        <Outlet />
      </div>  
    </div>
  );
}

export default RootLayout;