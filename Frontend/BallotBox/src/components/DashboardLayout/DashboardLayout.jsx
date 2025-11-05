// src/components/DashboardLayout/DashboardLayout.js
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import DashboardNavbar from '../DashboardNavbar/DashboardNavbar';
import DashboardSidebar from '../DashboardSidebar/DashboardSidebar';
import './DashboardLayout.css';

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="dashboard-layout">
      <DashboardNavbar onMenuToggle={toggleSidebar} />
      <div className="dashboard-main">
        <DashboardSidebar 
          isOpen={sidebarOpen} 
          onClose={closeSidebar} 
        />
        <main className="dashboard-content">
          <div className="content-wrapper">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;