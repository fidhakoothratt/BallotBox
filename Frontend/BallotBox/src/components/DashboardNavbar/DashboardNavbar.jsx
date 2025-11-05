// src/components/DashboardNavbar/DashboardNavbar.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './DashboardNavbar.css';

function DashboardNavbar({ onMenuToggle }) {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  return (
    <nav className="dashboard-navbar">
      <div className="navbar-container">
        {/* Left Section */}
        <div className="navbar-left">
          <button className="menu-toggle" onClick={onMenuToggle}>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
          
          <Link to="/dashboard" className="navbar-brand">
            <div className="brand-icon">🗳️</div>
            <span className="brand-text">BallotBox Dashboard</span>
          </Link>
        </div>

        {/* Right Section */}
        <div className="navbar-right">
          {/* Notifications */}
          <div className="nav-item">
            <button className="nav-icon-btn">
              <span className="icon">🔔</span>
              <span className="notification-badge">3</span>
            </button>
          </div>

          {/* User Menu */}
          <div className="nav-item user-menu-container">
            <button className="user-menu-btn" onClick={toggleUserMenu}>
              <div className="user-avatar">
                <img src="/api/placeholder/32/32" alt="User" />
              </div>
              <span className="user-name">John Doe</span>
              <span className="dropdown-arrow">▼</span>
            </button>

            {userMenuOpen && (
              <div className="user-dropdown">
                <Link to="/dashboard/profile" className="dropdown-item">
                  <span className="icon">👤</span>
                  My Profile
                </Link>
                <Link to="/dashboard/settings" className="dropdown-item">
                  <span className="icon">⚙️</span>
                  Settings
                </Link>
                <div className="dropdown-divider"></div>
                <button className="dropdown-item logout-btn">
                  <span className="icon">🚪</span>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default DashboardNavbar;