// src/components/DashboardSidebar/DashboardSidebar.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './DashboardSidebar.css';

function DashboardSidebar({ isOpen, onClose }) {
  const location = useLocation();

  const menuItems = [
    {
      path: '/dashboard',
      icon: '📊',
      label: 'Dashboard',
      exact: true
    },
    {
      path: '/dashboard/profile',
      icon: '👤',
      label: 'My Profile'
    },
    {
      path: '/dashboard/elections',
      icon: '🗳️',
      label: 'Elections'
    },
    {
      path: '/dashboard/vote',
      icon: '✓',
      label: 'Vote Now'
    },
    {
      path: '/dashboard/results',
      icon: '📈',
      label: 'Results'
    },
    {
      path: '/dashboard/history',
      icon: '🕒',
      label: 'Voting History'
    },
    {
      path: '/dashboard/settings',
      icon: '⚙️',
      label: 'Settings'
    }
  ];

  const isActive = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}
      
      <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h3>Navigation</h3>
          <button className="sidebar-close" onClick={onClose}>
            ×
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive(item.path, item.exact) ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              <img src="/api/placeholder/40/40" alt="User" />
            </div>
            <div className="user-details">
              <div className="user-name">John Doe</div>
              <div className="user-role">Voter</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default DashboardSidebar;