import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

const VerificationBadge = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="verification-badge">
        <ShieldCheck size={16} className="shield-icon" style={{ color: '#1d4ed8', flexShrink: 0 }} />
        <span>Verified by <strong>Global Media Verification Bureau</strong></span>
        <button 
          type="button" 
          onClick={() => setIsOpen(true)} 
          className="verify-link" 
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 'inherit' }}
        >
          View Certificate
        </button>
      </div>

      {isOpen && (
        <div className="alert-modal-overlay" style={{ zIndex: 10000 }}>
          <div className="alert-modal glass-panel" style={{ width: '90%', maxWidth: '900px', height: '80vh', padding: '1rem', display: 'flex', flexDirection: 'column' }}>
            <button className="alert-modal-close" aria-label="Close certificate" onClick={() => setIsOpen(false)} style={{ position: 'absolute', top: '15px', right: '15px', zIndex: 10 }}>
              <X size={24} />
            </button>
            <iframe 
              src={`${import.meta.env.BASE_URL}verification.html`} 
              style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px', marginTop: '20px', backgroundColor: '#f0f2f5' }} 
              title="Verification Certificate"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default VerificationBadge;
