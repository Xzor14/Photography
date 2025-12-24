import React, { useState, useEffect, useRef } from 'react';
import './TestimonialsSection.css';

function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const autoPlayRef = useRef(null);
  
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Wedding Client',
      text: 'The photos from our wedding day are absolutely breathtaking! LensCraft captured every special moment with such elegance and emotion. We couldn\'t be happier with the results.',
      rating: 5,
      avatar: '👰',
      date: 'March 2023',
      category: 'wedding',
      color: '#ff4081'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Business Owner',
      text: 'Professional, creative, and delivered beyond expectations. Our brand photos have increased social media engagement by 40%. The team understood our vision perfectly.',
      rating: 5,
      avatar: '💼',
      date: 'January 2023',
      category: 'commercial',
      color: '#2196f3'
    },
    {
      id: 3,
      name: 'Emma Rodriguez',
      role: 'Portrait Session',
      text: 'I\'ve never felt more comfortable in front of a camera. The results were natural, beautiful, and exactly what I wanted. Highly recommend for anyone looking for professional portraits.',
      rating: 5,
      avatar: '👩',
      date: 'December 2022',
      category: 'portrait',
      color: '#6a11cb'
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Corporate Event',
      text: 'Outstanding coverage of our annual conference. The team was professional, unobtrusive, and delivered stunning photos that perfectly captured the event\'s energy.',
      rating: 5,
      avatar: '🎓',
      date: 'November 2022',
      category: 'event',
      color: '#4caf50'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      role: 'Family Photography',
      text: 'Captured our family\'s personality perfectly! The photos are natural, fun, and will be cherished for generations. The photographer made everyone feel at ease.',
      rating: 5,
      avatar: '👨‍👩‍👧‍👦',
      date: 'October 2022',
      category: 'family',
      color: '#ff9800'
    }
  ];
  
  // Intersection Observer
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
  
  // Auto-play testimonials
  useEffect(() => {
    if (!isAutoPlaying || !isVisible) return;
    
    autoPlayRef.current = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, isVisible, testimonials.length]);
  
  const handlePrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };
  
  const handleNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex(prev => (prev + 1) % testimonials.length);
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };
  
  const goToTestimonial = (index) => {
    setIsAutoPlaying(false);
    setActiveIndex(index);
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
  };
  
  const testimonialStats = [
    { value: '4.9/5', label: 'Average Rating', icon: '⭐' },
    { value: '500+', label: 'Happy Clients', icon: '😊' },
    { value: '98%', label: 'Repeat Business', icon: '🔄' },
    { value: '24h', label: 'Response Time', icon: '⚡' }
  ];
  
  return (
    <section id="testimonials" className="testimonials" ref={sectionRef}>
      <div className="testimonials-background">
        <div className="bg-quotes">❝</div>
        <div className="bg-particles"></div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-text">
              What Our <span className="highlight">Clients</span> Say
            </span>
          </h2>
          <p className="section-subtitle">
            Real stories from happy clients who trusted us with their precious moments
          </p>
        </div>
        
        {/* Stats Banner */}
        <div className={`stats-banner ${isVisible ? 'visible' : ''}`}>
          {testimonialStats.map((stat, index) => (
            <div 
              key={index}
              className="stat-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
              <div className="stat-glow"></div>
            </div>
          ))}
        </div>
        
        {/* Testimonials Carousel */}
        <div className={`testimonials-carousel ${isVisible ? 'visible' : ''}`}>
          <div className="carousel-container">
            {/* Navigation Buttons */}
            <button 
              className="carousel-nav prev"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <span className="nav-icon">←</span>
            </button>
            
            <button 
              className="carousel-nav next"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <span className="nav-icon">→</span>
            </button>
            
            {/* Testimonial Cards */}
            <div className="carousel-track">
              {testimonials.map((testimonial, index) => {
                const isActive = index === activeIndex;
                const isPrev = index === (activeIndex - 1 + testimonials.length) % testimonials.length;
                const isNext = index === (activeIndex + 1) % testimonials.length;
                
                return (
                  <div
                    key={testimonial.id}
                    className={`testimonial-card ${isActive ? 'active' : ''} ${isPrev ? 'prev' : ''} ${isNext ? 'next' : ''}`}
                    style={{
                      '--card-color': testimonial.color,
                      transform: `translateX(${(index - activeIndex) * 110}%) scale(${isActive ? 1 : 0.9})`
                    }}
                    onClick={() => goToTestimonial(index)}
                    role="button"
                    tabIndex={0}
                    aria-label={`View testimonial from ${testimonial.name}`}
                  >
                    <div className="card-inner">
                      {/* Quote Icon */}
                      <div className="quote-icon">❝</div>
                      
                      {/* Testimonial Text */}
                      <div className="testimonial-text">
                        <p>{testimonial.text}</p>
                      </div>
                      
                      {/* Rating */}
                      <div className="rating-stars">
                        {[...Array(5)].map((_, i) => (
                          <span 
                            key={i}
                            className={`star ${i < testimonial.rating ? 'filled' : ''}`}
                            style={{ color: testimonial.color }}
                          >
                            ★
                          </span>
                        ))}
                        <span className="rating-value">{testimonial.rating}.0</span>
                      </div>
                      
                      {/* Author Info */}
                      <div className="author-info">
                        <div className="author-avatar" style={{ backgroundColor: testimonial.color }}>
                          {testimonial.avatar}
                        </div>
                        <div className="author-details">
                          <h4 className="author-name">{testimonial.name}</h4>
                          <div className="author-meta">
                            <span className="author-role">{testimonial.role}</span>
                            <span className="meta-separator">•</span>
                            <span className="author-date">{testimonial.date}</span>
                          </div>
                          <div className="author-category">
                            <span className="category-badge" style={{ backgroundColor: testimonial.color }}>
                              {testimonial.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Card Glow */}
                      <div className="card-glow" style={{ backgroundColor: testimonial.color }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Indicators */}
            <div className="carousel-indicators">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => goToTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  style={{ 
                    backgroundColor: index === activeIndex ? testimonials[activeIndex].color : 'rgba(255, 255, 255, 0.2)'
                  }}
                >
                  <span className="indicator-progress"></span>
                </button>
              ))}
            </div>
            
            {/* Auto-play Toggle */}
            <div className="autoplay-control">
              <button
                className={`autoplay-btn ${isAutoPlaying ? 'playing' : 'paused'}`}
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                aria-label={isAutoPlaying ? 'Pause auto-play' : 'Resume auto-play'}
              >
                <span className="autoplay-icon">
                  {isAutoPlaying ? '⏸️' : '▶️'}
                </span>
                <span className="autoplay-text">
                  {isAutoPlaying ? 'Pause' : 'Play'}
                </span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Categories Tabs */}
        <div className={`categories-tabs ${isVisible ? 'visible' : ''}`}>
          <h3 className="categories-title">Browse by Category</h3>
          <div className="categories-list">
            {[
              { name: 'All', count: testimonials.length, icon: '🌟', active: true },
              { name: 'Wedding', count: 1, icon: '💍', active: false },
              { name: 'Portrait', count: 1, icon: '👤', active: false },
              { name: 'Commercial', count: 1, icon: '🏢', active: false },
              { name: 'Event', count: 1, icon: '🎉', active: false },
              { name: 'Family', count: 1, icon: '👨‍👩‍👧‍👦', active: false }
            ].map((category, index) => (
              <button
                key={index}
                className={`category-tab ${category.active ? 'active' : ''}`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
                <span className="category-count">{category.count}</span>
              </button>
            ))}
          </div>
        </div>
        
        {/* Video Testimonials Preview */}
        <div className={`video-testimonials ${isVisible ? 'visible' : ''}`}>
          <h3 className="video-title">Video Testimonials</h3>
          <p className="video-subtitle">Hear directly from our happy clients</p>
          
          <div className="video-grid">
            {[
              { title: 'Wedding Story', duration: '2:30', views: '1.2K', thumbnail: '🎥' },
              { title: 'Business Transformation', duration: '3:15', views: '2.4K', thumbnail: '📊' },
              { title: 'Family Moments', duration: '2:00', views: '0.9K', thumbnail: '🏠' }
            ].map((video, index) => (
              <div 
                key={index}
                className="video-card"
                style={{ animationDelay: `${index * 0.2}s` }}
                role="button"
                tabIndex={0}
              >
                <div className="video-thumbnail">
                  <div className="thumbnail-placeholder">
                    {video.thumbnail}
                  </div>
                  <div className="play-button">
                    <span className="play-icon">▶</span>
                  </div>
                  <div className="video-duration">{video.duration}</div>
                </div>
                <div className="video-info">
                  <h4 className="video-card-title">{video.title}</h4>
                  <div className="video-meta">
                    <span className="meta-icon">👁️</span>
                    <span className="meta-text">{video.views} views</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="view-all-videos">
            <span className="btn-icon">🎬</span>
            <span className="btn-text">View All Video Testimonials</span>
          </button>
        </div>
        
        {/* CTA Section */}
        <div className={`testimonials-cta ${isVisible ? 'visible' : ''}`}>
          <div className="cta-content">
            <h3 className="cta-title">Ready to Create Your Success Story?</h3>
            <p className="cta-subtitle">
              Join hundreds of satisfied clients who trusted us with their precious moments
            </p>
            <div className="cta-buttons">
              <button 
                className="cta-btn primary"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="btn-icon">📅</span>
                <span className="btn-text">Book Your Session</span>
              </button>
              <button 
                className="cta-btn secondary"
                onClick={() => document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="btn-icon">🖼️</span>
                <span className="btn-text">View More Work</span>
              </button>
            </div>
          </div>
          <div className="cta-decoration">
            <div className="decoration-star">⭐</div>
            <div className="decoration-star">⭐</div>
            <div className="decoration-star">⭐</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(TestimonialsSection);
