import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/span-file', label: 'SPAN File', icon: '📄' },
    { path: '/positions', label: 'Positions', icon: '👥' },
    { path: '/risk-report', label: 'Risk Report', icon: '📈' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1 className="company-name">DB INTERNATIONAL</h1>
        <p className="app-name">RISK COMMAND</p>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
