import React from 'react';
import { X, AlertCircle } from 'lucide-react';

const AlertModal = ({ isOpen, onClose, title, message, icon: Icon = AlertCircle, actions }) => {
  if (!isOpen) return null;

  return (
    <div className="alert-modal-overlay">
      <div className="alert-modal glass-panel">
        <button className="alert-modal-close" onClick={onClose}>
          <X size={20} />
        </button>
        <div className="alert-modal-content">
          <div className="alert-modal-icon">
            <Icon size={40} className="text-pink" />
          </div>
          <h2 className="alert-modal-title">{title}</h2>
          <p className="alert-modal-message">{message}</p>
          {actions && <div className="alert-modal-actions">{actions}</div>}
        </div>
      </div>
    </div>
  );
};

export default AlertModal;
