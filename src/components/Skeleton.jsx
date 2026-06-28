import React from 'react';
import '../styles/skeleton.css';

export const TableSkeleton = ({ rows = 5 }) => {
  return (
    <div className="skeleton-table-wrapper">
      <table className="skeleton-table">
        <thead>
          <tr>
            <th style={{ width: '80px' }}><div className="skeleton-bar header" /></th>
            <th><div className="skeleton-bar header" /></th>
            <th><div className="skeleton-bar header" /></th>
            <th><div className="skeleton-bar header" /></th>
            <th style={{ width: '150px' }}><div className="skeleton-bar header" /></th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, idx) => (
            <tr key={idx}>
              <td><div className="skeleton-bar id" /></td>
              <td>
                <div className="skeleton-name-group">
                  <div className="skeleton-avatar" />
                  <div className="skeleton-bar text-long" />
                </div>
              </td>
              <td><div className="skeleton-bar text-medium" /></td>
              <td><div className="skeleton-bar badge" /></td>
              <td>
                <div className="skeleton-actions">
                  <div className="skeleton-btn" />
                  <div className="skeleton-btn" />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const CardSkeleton = ({ count = 6 }) => {
  return (
    <div className="skeleton-card-grid">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="skeleton-card glassmorphism">
          <div className="skeleton-card-header">
            <div className="skeleton-avatar" />
            <div className="skeleton-header-info">
              <div className="skeleton-bar text-medium" />
              <div className="skeleton-bar text-short" />
            </div>
          </div>
          <div className="skeleton-card-body">
            <div className="skeleton-bar text-long" />
            <div className="skeleton-bar badge" style={{ marginTop: '12px' }} />
          </div>
          <div className="skeleton-card-actions">
            <div className="skeleton-btn-long" />
            <div className="skeleton-btn-long" />
          </div>
        </div>
      ))}
    </div>
  );
};
