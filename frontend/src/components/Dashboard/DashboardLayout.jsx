import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Common/Sidebar';
import DashboardHeader from './Common/header';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        <main className="container mx-auto py-8 px-4 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
