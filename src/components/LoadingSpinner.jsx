import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="camera-loader">
        <div className="camera-lens">
          <div className="lens-ring"></div>
          <div className="lens-inner"></div>
        </div>
        <div className="loader-text">Loading...</div>
      </div>
    </div>
  );
}

export default LoadingSpinner;
