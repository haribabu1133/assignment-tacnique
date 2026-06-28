import React, { useEffect } from 'react';
import { AlertTriangle, X, Trash2 } from 'lucide-react';
import '../styles/confirm.css';

export const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onCancel();
      if (e.key === 'Enter' && isOpen) onConfirm();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onConfirm, onCancel]);

  if (!isOpen) return null;

  return (
    <div className="confirm-overlay" onClick={onCancel} role="presentation">
      <div
        className="confirm-dialog glassmorphism"
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-desc"
      >
        <div className="confirm-icon-wrap">
          <AlertTriangle size={28} />
        </div>

        <div className="confirm-body">
          <h3 id="confirm-title">{title || 'Confirm Action'}</h3>
          <p id="confirm-desc">{message || 'Are you sure you want to proceed? This action cannot be undone.'}</p>
        </div>

        <div className="confirm-actions">
          <button className="btn-cancel confirm-btn" onClick={onCancel}>
            <X size={16} /> Cancel
          </button>
          <button className="btn-danger confirm-btn" onClick={onConfirm}>
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};
