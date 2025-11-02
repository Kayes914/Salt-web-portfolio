import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Dashboard Imports
import DashboardLayout from './components/Dashboard/DashboardLayout';
import Dashboard from './components/Dashboard/Dashboard';
import Users from './components/Dashboard/Users/Users';
import Settings from './components/Dashboard/Settings/Settings';

// Main Website Imports
import Navbar from './components/MainWebsite/shared/Navbar';
import Footer from './components/MainWebsite/shared/Footer';
import Hero from './components/MainWebsite/Home/Hero';
import WhoWeAre from './components/MainWebsite/Home/WhoWeAre';
import BrandLogos from './components/MainWebsite/Home/BrandLogos';

// Main App Layout Component
const MainWebsiteLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children || <Hero />}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* Main Website Routes */}
        <Route path="/" element={<MainWebsiteLayout />}>
          <Route index element={<Hero />} />
          <Route path="about" element={<WhoWeAre />} />
          <Route path="brands" element={<BrandLogos />} />
          <Route path="contact" element={<div>Contact Page</div>} />
        </Route>

        {/* Redirect */}
        <Route path="/home" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;