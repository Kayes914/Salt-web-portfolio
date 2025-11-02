// Dashboard Sidebar Component
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  console.log('Current location:', location);

  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-4">
      <h2 className="text-xl font-bold mb-6">Admin Dashboard</h2>
      <nav>
        <ul className="space-y-2">
          <li className="p-2 hover:bg-gray-700 rounded">
            <Link to="/dashboard" className="block" onClick={() => console.log('Dashboard link clicked')}>Dashboard</Link>
          </li>
          <li className="p-2 hover:bg-gray-700 rounded">
            <Link to="/dashboard/users" className="block" onClick={() => console.log('Users link clicked')}>Users</Link>
          </li>
          <li className="p-2 hover:bg-gray-700 rounded">
            <Link to="/dashboard/settings" className="block" onClick={() => console.log('Settings link clicked')}>Settings</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
