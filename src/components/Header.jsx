import React from 'react';
import { Sun, Moon, Users, FolderTree, Activity } from 'lucide-react';
import '../styles/header.css';

export const Header = ({ users, theme, toggleTheme }) => {
  // Get unique departments count
  const departmentsCount = new Set(
    users.map(u => u.department).filter(Boolean)
  ).size;

  return (
    <header className="dashboard-header">
      <div className="header-top">
        <div className="brand-logo">
          <div className="logo-icon">
            <Users size={24} />
          </div>
          <div>
            <h1>UserSphere</h1>
            <p className="brand-subtitle">Corporate Directory Manager</p>
          </div>
        </div>

        <button 
          className="theme-toggle-btn glassmorphism" 
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card glassmorphism">
          <div className="stat-icon-wrapper blue">
            <Users size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Users</span>
            <span className="stat-value">{users.length}</span>
          </div>
        </div>

        <div className="stat-card glassmorphism">
          <div className="stat-icon-wrapper purple">
            <FolderTree size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">Departments</span>
            <span className="stat-value">{departmentsCount}</span>
          </div>
        </div>

        <div className="stat-card glassmorphism">
          <div className="stat-icon-wrapper green">
            <Activity size={20} />
          </div>
          <div className="stat-info">
            <span className="stat-label">API Status</span>
            <span className="stat-value api-online">Online</span>
          </div>
        </div>
      </div>
    </header>
  );
};
