import React, { useState, useEffect } from 'react';
import './LoadingScreen.css';

const LoadingScreen = ({ onComplete, duration = 3000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate checking backend status or waiting for initial load
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="loading-screen-overlay">
      <div className="loading-content">
        <div className="loading-logo">
          Medi-<span className="text-cyan logo-anim">8R</span>
        </div>
        <div className="loading-spinner">
          <div className="spinner-ring spinner-ring-1"></div>
          <div className="spinner-ring spinner-ring-2"></div>
        </div>
        <p className="loading-text">Waking up the servers...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
