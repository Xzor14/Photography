import React, { useEffect, useState, useRef } from 'react';
import ImageOptimizer from './ImageOptimizer';
import './HeroSection.css';

function HeroSection({ loaded, scrollY }) {
  const [charactersRevealed, setCharactersRevealed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  
  const titleText = "CAPTURE THE MOMENT";
  const titleWords = titleText.split(' ');
  
  // Character reveal animation
  useEffect(() => {
    if (loaded) {
      const timer = setTimeout(() => {
        setCharactersRevealed(true);
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [loaded]);
  
  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return;
      
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      setMousePosition({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Parallax effect
  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.3}px) scale(${1 + scrollY * 0.0002})`
  };
  
  // Mouse parallax effect
  const mouseParallaxStyle = {
    transform: `translate(${mousePosition.x * 0.01}%, ${mousePosition.y * 0.01}%)`
  };
  
  const stats = [
    { value: '15+', label: 'Years Experience', delay: 0 },
    { value: '2,500+', label: 'Photosessions', delay: 0.1 },
    { value: '100%', label: 'Client Satisfaction', delay: 0.2 },
    { value: '50+', label: 'Awards Won', delay: 0.3 }
  ];
  
  return (
    <section id="home" className="hero" ref={heroRef}>
      {/* Background Layers */}
      <div className="hero-background">
        <div className="bg-layer bg-layer-1" style={parallaxStyle}>
          <div className="gradient-overlay"></div>
        </div>
        
        <div className="bg-layer bg-layer-2" style={{...parallaxStyle, ...mouseParallaxStyle}}>
          <div className="lens-flare"></div>
          <div className="light-beams"></div>
        </div>
        
        {/* Particle Overlay */}
        <div className="particle-overlay">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 20 + 10}s`
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Hero Content */}
      <div className="hero-content container">
        <div className={`hero-text ${loaded ? 'loaded' : ''}`}>
          {/* Animated Title */}
          <div className="title-container">
            <h1 className="hero-title">
              {titleWords.map((word, wordIndex) => (
                <span key={wordIndex} className="title-word">
                  {word.split('').map((char, charIndex) => (
                    <span
                      key={`${wordIndex}-${charIndex}`}
                      className={`title-char ${charactersRevealed ? 'revealed' : ''}`}
                      style={{
                        animationDelay: `${(wordIndex * 0.1) + (charIndex * 0.03)}s`
                      }}
                    >
                      {char}
                    </span>
                  ))}
                  {wordIndex < titleWords.length - 1 && (
                    <span className="title-space"> </span>
                  )}
                </span>
              ))}
            </h1>
            
            {/* Camera Icon Animation */}
            <div className="camera-animation">
              <div className="camera-body">
                <div className="camera-lens">
                  <div className="lens-inner"></div>
                  <div className="lens-aperture"></div>
                </div>
                <div className="camera-shutter"></div>
              </div>
              <div className="light-flash"></div>
            </div>
          </div>
          
          {/* Subtitle */}
          <p className="hero-subtitle">
            Professional photography that tells your unique story through the lens of creativity and passion
          </p>
          
          {/* CTA Buttons */}
          <div className="hero-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="btn-icon">🖼️</span>
              <span className="btn-text">View Gallery</span>
              <div className="btn-hover-effect"></div>
            </button>
            
            <button 
              className="btn btn-secondary"
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="btn-icon">📅</span>
              <span className="btn-text">Book Session</span>
              <div className="btn-hover-effect"></div>
            </button>
          </div>
        </div>
        
        {/* Stats Section */}
        <div className={`hero-stats ${loaded ? 'loaded' : ''}`}>
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="stat-card"
              style={{ animationDelay: `${0.5 + (index * 0.1)}s` }}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-glow"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="mouse-wheel"></div>
        </div>
        <div className="scroll-text">Scroll to explore</div>
        <div className="scroll-line"></div>
      </div>
      
      {/* Hero Image (Optional) */}
      <div className="hero-image-container">
        <ImageOptimizer
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-1.2.1"
          alt="Photographer at work"
          className="hero-image"
          lazy={true}
        />
        <div className="image-overlay"></div>
      </div>
    </section>
  );
}

export default React.memo(HeroSection);
