import React, { useState, useEffect, useCallback } from 'react';
import './BackToTopButton.css';

function BackToTopButton({ scrollY }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  
  // Show button when scrolled down
  useEffect(() => {
    setIsVisible(scrollY > 300);
  }, [scrollY]);
  
  // Handle scroll to top
  const scrollToTop = useCallback(() => {
    setIsScrolling(true);
    
    const scrollStep = -scrollY / 15;
    const scrollInterval = setInterval(() => {
      if (window.pageYOffset === 0) {
        clearInterval(scrollInterval);
        setIsScrolling(false);
      }
      window.scrollBy(0, scrollStep);
    }, 15);
    
    // Smooth scroll fallback
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    
    // Reset after animation
    setTimeout(() => setIsScrolling(false), 1000);
  }, [scrollY]);
  
  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.key === 'Home' || (e.key === 'ArrowUp' && e.ctrlKey)) && isVisible) {
        e.preventDefault();
        scrollToTop();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, scrollToTop]);
  
  // Calculate progress percentage
  const progressPercentage = Math.min((scrollY / (document.body.scrollHeight - window.innerHeight)) * 100, 100);
  
  return (
    <button
      className={`back-to-top ${isVisible ? 'visible' : ''} ${isHovered ? 'hovered' : ''} ${isScrolling ? 'scrolling' : ''}`}
      onClick={scrollToTop}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label="Scroll to top"
      title="Back to top"
      style={{
        '--progress': `${progressPercentage}%`
      }}
    >
      {/* Progress ring */}
      <div className="progress-ring">
        <svg className="progress-circle" viewBox="0 0 100 100">
          <circle className="progress-bg" cx="50" cy="50" r="45" />
          <circle className="progress-fill" cx="50" cy="50" r="45" />
        </svg>
      </div>
      
      {/* Camera icon with animation */}
      <div className="camera-icon">
        <div className="camera-body">
          <div className="camera-lens">
            <div className="lens-inner"></div>
            <div className="lens-aperture"></div>
          </div>
          <div className="camera-flash"></div>
        </div>
      </div>
      
      {/* Arrow icon */}
      <div className="arrow-icon">
        <span className="arrow-up">↑</span>
      </div>
      
      {/* Tooltip */}
      <div className="tooltip">
        <span className="tooltip-text">Back to Top</span>
        <span className="tooltip-progress">{Math.round(progressPercentage)}%</span>
      </div>
      
      {/* Ripple effect */}
      <div className="ripple-effect"></div>
    </button>
  );
}

export default React.memo(BackToTopButton);
