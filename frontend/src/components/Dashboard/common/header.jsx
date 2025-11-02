import React from 'react';
import { useLocation } from 'react-router-dom';

const DashboardHeader = () => {
  const location = useLocation();
  
  // Map of route paths to their display names
  const pagetitles = {
    '/dashboard': 'Dashboard',
    '/dashboard/users': 'User Management',
    '/dashboard/settings': 'Settings'
  };

  // Get the current page title based on the location, with a default fallback
  const pageTitle = pagetitles[location.pathname] || 'Dashboard';

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">{pageTitle}</h1>
      <div className="flex items-center space-x-4">
        {/* You can add user info, notifications, etc. here */}
        <div className="flex items-center">
          <span className="mr-2">Welcome, Admin</span>
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
