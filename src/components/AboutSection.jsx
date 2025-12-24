import React, { useState, useEffect, useRef } from 'react';
import ImageOptimizer from './ImageOptimizer';
import './AboutSection.css';

function AboutSection() {
  const [activeTimeline, setActiveTimeline] = useState(2); // Start at middle item
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  const timelineItems = [
    { 
      year: '2008', 
      title: 'Foundation', 
      desc: 'Started with passion and a single camera',
      icon: '📸'
    },
    { 
      year: '2012', 
      title: 'First Studio', 
      desc: 'Opened our first professional studio',
      icon: '🏢'
    },
    { 
      year: '2016', 
      title: 'International Recognition', 
      desc: 'Won first international photography award',
      icon: '🏆'
    },
    { 
      year: '2020', 
      title: 'Digital Expansion', 
      desc: 'Launched virtual photoshoot services',
      icon: '💻'
    },
    { 
      year: '2023', 
      title: 'Present Day', 
      desc: 'Serving clients worldwide with excellence',
      icon: '🌍'
    }
  ];
  
  // Intersection Observer untuk animasi saat scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  // Auto-rotate timeline
  useEffect(() => {
    if (!isVisible) return;
    
    const interval = setInterval(() => {
      setActiveTimeline(prev => (prev + 1) % timelineItems.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isVisible, timelineItems.length]);
  
  const stats = [
    { value: '15+', label: 'Years Experience' },
    { value: '50+', label: 'Professional Team' },
    { value: '2,500+', label: 'Projects Completed' },
    { value: '98%', label: 'Client Satisfaction' }
  ];
  
  const values = [
    { icon: '🎯', title: 'Excellence', desc: 'Striving for perfection in every shot' },
    { icon: '🤝', title: 'Integrity', desc: 'Honest and transparent in all dealings' },
    { icon: '💡', title: 'Innovation', desc: 'Always exploring new creative angles' },
    { icon: '❤️', title: 'Passion', desc: 'Love for photography drives our work' }
  ];
  
  return (
    <section id="about" className="about" ref={sectionRef}>
      <div className="section-background">
        <div className="bg-aperture"></div>
        <div className="bg-grid"></div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-text">
              Our <span className="highlight">Photography</span> Journey
            </span>
          </h2>
          <p className="section-subtitle">
            Capturing moments and creating memories since 2008
          </p>
        </div>
        
        <div className="about-content">
          {/* Left Column - Story */}
          <div className="about-story">
            <div className={`story-text ${isVisible ? 'visible' : ''}`}>
              <p className="story-paragraph">
                At <span className="brand-name">LensCraft</span>, we believe every moment has a 
                story worth telling. What started as a passion project in 2008 has evolved 
                into a premier photography studio dedicated to capturing life's most 
                precious moments.
              </p>
              
              <p className="story-paragraph">
                Our journey began with a single camera and a dream. Today, we're a team 
                of passionate photographers, editors, and visual storytellers committed 
                to transforming fleeting instants into 
                <span className="text-emphasis"> timeless memories</span>.
              </p>
              
              <div className="story-stats">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="story-stat"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="stat-circle">
                      <span className="stat-value">{stat.value}</span>
                    </div>
                    <span className="stat-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Core Values */}
            <div className={`core-values ${isVisible ? 'visible' : ''}`}>
              <h3 className="values-title">Our Core Values</h3>
              <div className="values-grid">
                {values.map((value, index) => (
                  <div 
                    key={index}
                    className="value-card"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="value-icon">{value.icon}</div>
                    <h4 className="value-title">{value.title}</h4>
                    <p className="value-desc">{value.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Column - Timeline & Visual */}
          <div className="about-visual">
            {/* Interactive Timeline */}
            <div className={`timeline-container ${isVisible ? 'visible' : ''}`}>
              <div className="timeline-header">
                <h3 className="timeline-title">Our Journey Timeline</h3>
                <div className="timeline-controls">
                  <button 
                    className="timeline-btn prev"
                    onClick={() => setActiveTimeline(prev => (prev - 1 + timelineItems.length) % timelineItems.length)}
                    aria-label="Previous milestone"
                  >
                    ←
                  </button>
                  <div className="timeline-counter">
                    <span className="current">{activeTimeline + 1}</span>
                    <span className="separator">/</span>
                    <span className="total">{timelineItems.length}</span>
                  </div>
                  <button 
                    className="timeline-btn next"
                    onClick={() => setActiveTimeline(prev => (prev + 1) % timelineItems.length)}
                    aria-label="Next milestone"
                  >
                    →
                  </button>
                </div>
              </div>
              
              <div className="timeline-track">
                <div 
                  className="timeline-progress"
                  style={{ width: `${(activeTimeline / (timelineItems.length - 1)) * 100}%` }}
                ></div>
                
                <div className="timeline-items">
                  {timelineItems.map((item, index) => (
                    <div 
                      key={index}
                      className={`timeline-item ${index === activeTimeline ? 'active' : ''} ${index < activeTimeline ? 'passed' : ''}`}
                      onClick={() => setActiveTimeline(index)}
                      onMouseEnter={() => setActiveTimeline(index)}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${item.year} milestone: ${item.title}`}
                    >
                      <div className="timeline-marker">
                        <div className="timeline-dot"></div>
                        <div className="timeline-year">{item.year}</div>
                      </div>
                      
                      {index === activeTimeline && (
                        <div className="timeline-content">
                          <div className="timeline-icon">{item.icon}</div>
                          <h4 className="timeline-item-title">{item.title}</h4>
                          <p className="timeline-item-desc">{item.desc}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Camera Visual */}
            <div className={`camera-visual ${isVisible ? 'visible' : ''}`}>
              <div className="camera-model">
                <div className="camera-body">
                  <div className="camera-lens">
                    <div className="lens-rings">
                      <div className="ring ring-1"></div>
                      <div className="ring ring-2"></div>
                      <div className="ring ring-3"></div>
                    </div>
                    <div className="lens-glass"></div>
                  </div>
                  <div className="camera-grip"></div>
                  <div className="camera-viewfinder"></div>
                </div>
                <div className="camera-flash" style={{ animationDelay: `${activeTimeline * 0.5}s` }}></div>
              </div>
              
              <div className="film-roll">
                <div className="film-strip">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div 
                      key={i}
                      className={`film-frame ${i === activeTimeline % 6 ? 'active' : ''}`}
                      style={{ animationDelay: `${i * 0.2}s` }}
                    >
                      <div className="frame-image"></div>
                      <div className="frame-perforation"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Team Section */}
        <div className={`team-section ${isVisible ? 'visible' : ''}`}>
          <h3 className="team-title">Meet Our Creative Team</h3>
          <p className="team-subtitle">
            Passionate photographers dedicated to capturing your story
          </p>
          
          <div className="team-grid">
            {[
              { name: 'Sarah Chen', role: 'Lead Photographer', specialty: 'Portrait & Wedding' },
              { name: 'Marcus Rodriguez', role: 'Landscape Specialist', specialty: 'Nature & Urban' },
              { name: 'Emma Johnson', role: 'Creative Director', specialty: 'Commercial & Editorial' },
              { name: 'David Park', role: 'Photo Editor', specialty: 'Post-Production' }
            ].map((member, index) => (
              <div key={index} className="team-card">
                <div className="member-avatar">
                  <div className="avatar-image">
                    <span className="avatar-icon">📷</span>
                  </div>
                  <div className="avatar-glow"></div>
                </div>
                <div className="member-info">
                  <h4 className="member-name">{member.name}</h4>
                  <p className="member-role">{member.role}</p>
                  <p className="member-specialty">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(AboutSection);
