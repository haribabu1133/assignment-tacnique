import React from 'react';
import { Edit2, Trash2, ArrowUp, ArrowDown, Mail, Landmark } from 'lucide-react';
import '../styles/table.css';

export const UserTable = ({
  users,
  sortState,
  onSortChange,
  onEditClick,
  onDeleteClick
}) => {
  const getSortIcon = (columnKey) => {
    if (sortState.key !== columnKey) return null;
    return sortState.direction === 'asc' 
      ? <ArrowUp size={14} className="sort-arrow" /> 
      : <ArrowDown size={14} className="sort-arrow" />;
  };

  const handleHeaderClick = (columnKey) => {
    const direction = sortState.key === columnKey && sortState.direction === 'asc' ? 'desc' : 'asc';
    onSortChange(columnKey, direction);
  };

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
    <div className="table-responsive-wrapper glassmorphism">
      <table className="user-table">
        <thead>
          <tr>
            <th 
              className="sortable-header" 
              onClick={() => handleHeaderClick('id')}
              style={{ width: '80px' }}
            >
              <span>ID</span>
              {getSortIcon('id')}
            </th>
            <th 
              className="sortable-header" 
              onClick={() => handleHeaderClick('firstName')}
            >
              <span>First Name</span>
              {getSortIcon('firstName')}
            </th>
            <th 
              className="sortable-header" 
              onClick={() => handleHeaderClick('lastName')}
            >
              <span>Last Name</span>
              {getSortIcon('lastName')}
            </th>
            <th 
              className="sortable-header" 
              onClick={() => handleHeaderClick('email')}
            >
              <span>Email</span>
              {getSortIcon('email')}
            </th>
            <th 
              className="sortable-header" 
              onClick={() => handleHeaderClick('department')}
            >
              <span>Department</span>
              {getSortIcon('department')}
            </th>
            <th className="actions-header" style={{ width: '120px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id} className="user-row">
              <td className="cell-id">#{user.id}</td>
              <td className="cell-name font-semibold">
                <div className="avatar-wrapper">
                  <div className="user-avatar">
                    {getInitials(user)}
                  </div>
                  <span>{user.firstName}</span>
                </div>
              </td>
              <td className="cell-lastname">{user.lastName}</td>
              <td className="cell-email">
                <div className="icon-text">
                  <Mail size={14} className="cell-icon" />
                  <span>{user.email}</span>
                </div>
              </td>
              <td className="cell-dept">
                <span className="dept-badge">
                  <Landmark size={12} style={{ marginRight: '4px' }} />
                  {user.department}
                </span>
              </td>
              <td className="cell-actions">
                <div className="action-buttons">
                  <button 
                    className="action-btn edit" 
                    onClick={() => onEditClick(user)}
                    aria-label={`Edit ${user.firstName}`}
                  >
                    <Edit2 size={16} />
                  </button>
                  <button 
                    className="action-btn delete" 
                    onClick={() => onDeleteClick(user.id)}
                    aria-label={`Delete ${user.firstName}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
