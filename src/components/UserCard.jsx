import React from 'react';
import { Edit2, Trash2, Mail, Landmark, Shield } from 'lucide-react';
import '../styles/table.css'; // Shared table/card layout styles

export const UserCard = ({
  users,
  onEditClick,
  onDeleteClick
}) => {
  if (users.length === 0) {
    return (
      <div className="no-data-state glassmorphism">
        <h3>No users found</h3>
        <p>Try adjusting your search query or filter settings.</p>
      </div>
    );
  }

  // Helper to get initials
  const getInitials = (user) => {
    const f = user.firstName ? user.firstName[0] : '';
    const l = user.lastName ? user.lastName[0] : '';
    return (f + l).toUpperCase() || '?';
  };

  return (
    <div className="card-grid-container">
      {users.map((user) => (
        <div key={user.id} className="user-card glassmorphism">
          {/* Card Header with ID and Avatar */}
          <div className="card-header">
            <span className="card-id">#{user.id}</span>
            <div className="card-avatar">
              {getInitials(user)}
            </div>
            <h3 className="card-name">{user.firstName} {user.lastName}</h3>
          </div>

          {/* Card Body */}
          <div className="card-body">
            <div className="card-info-item">
              <Mail size={14} className="card-info-icon" />
              <span className="card-info-text">{user.email}</span>
            </div>
            
            <div className="card-info-item" style={{ marginTop: '8px' }}>
              <Landmark size={14} className="card-info-icon" />
              <span className="dept-badge card-dept">
                {user.department}
              </span>
            </div>
          </div>

          {/* Card Actions */}
          <div className="card-actions">
            <button 
              className="card-action-btn edit glassmorphism" 
              onClick={() => onEditClick(user)}
              aria-label={`Edit ${user.firstName}`}
            >
              <Edit2 size={14} />
              <span>Edit</span>
            </button>
            
            <button 
              className="card-action-btn delete glassmorphism" 
              onClick={() => onDeleteClick(user.id)}
              aria-label={`Delete ${user.firstName}`}
            >
              <Trash2 size={14} />
              <span>Delete</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
