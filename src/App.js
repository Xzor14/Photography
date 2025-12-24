import React, { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

// Particle Background Component (Moved up to avoid hoisting issues)
const ParticlesBackground = () => {
  return (
    <div className="particles-background">
      {Array.from({ length: 20 }).map((_, i) => (
        <div 
          key={i} 
          className="particle" 
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
          }}
        />
      ))}
    </div>
  );
};

// Header Component
const Header = ({ activeTab, setActiveTab, scrollY }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  
  useEffect(() => {
    setHeaderScrolled(scrollY > 50);
  }, [scrollY]);
  
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'services', label: 'Services' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' }
  ];
  
  const handleNavClick = useCallback((id) => {
    setActiveTab(id);
    setMenuOpen(false);
    
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  }, [setActiveTab]);
  
  return (
    <header className={`header ${headerScrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="container">
        <div className="logo">
          <span className="logo-icon">📷</span>
          <h1 className="logo-text">LensCraft</h1>
          <div className="logo-subtitle">PHOTOGRAPHY</div>
        </div>
        
        <button 
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <ul>
            {navItems.map(item => (
              <li key={item.id}>
                <a 
                  href={`#${item.id}`} 
                  className={activeTab === item.id ? 'active' : ''}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                >
                  <span className="nav-icon">
                    {item.id === 'home' && '🏠'}
                    {item.id === 'about' && '👁️'}
                    {item.id === 'gallery' && '🖼️'}
                    {item.id === 'services' && '✨'}
                    {item.id === 'testimonials' && '💬'}
                    {item.id === 'contact' && '✉️'}
                  </span>
                  <span className="nav-label">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

// Hero Section
const HeroSection = ({ loaded, scrollY }) => {
  const parallaxRef = useRef(null);
  
  const parallaxStyle = {
    transform: `translateY(${scrollY * 0.5}px)`
  };
  
  return (
    <section id="home" className="hero">
      <div className="hero-background" ref={parallaxRef} style={parallaxStyle}>
        <div className="background-lens-flare"></div>
        <div className="background-aperture"></div>
        <div className="background-overlay"></div>
      </div>
      
      <div className="hero-content">
        <div className={`hero-text ${loaded ? 'loaded' : ''}`}>
          <div className="title-container">
            <h2 className="hero-title">
              <span className="title-line">
                <span className="title-char">C</span>
                <span className="title-char">A</span>
                <span className="title-char">P</span>
                <span className="title-char">T</span>
                <span className="title-char">U</span>
                <span className="title-char">R</span>
                <span className="title-char">E</span>
              </span>
              <span className="title-line">
                <span className="title-word">
                  <span className="title-char">T</span>
                  <span className="title-char">H</span>
                  <span className="title-char">E</span>
                </span>
                <span className="title-word highlight">
                  <span className="title-char">M</span>
                  <span className="title-char">O</span>
                  <span className="title-char">M</span>
                  <span className="title-char">E</span>
                  <span className="title-char">N</span>
                  <span className="title-char">T</span>
                </span>
              </span>
            </h2>
            <div className="title-decoration">
              <div className="camera-icon">📸</div>
              <div className="light-ray"></div>
            </div>
          </div>
          
          <p className="hero-subtitle">
            Professional photography that tells your unique story through the lens
          </p>
          <div className="hero-buttons">
            <a href="#gallery" className="btn btn-primary">
              <span className="btn-text">View Gallery</span>
              <span className="btn-icon">→</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span className="btn-text">Book a Session</span>
              <span className="btn-icon">📅</span>
            </a>
          </div>
        </div>
        
        <div className={`hero-stats ${loaded ? 'loaded' : ''}`}>
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '2,500+', label: 'Photosessions' },
            { value: '100%', label: 'Client Satisfaction' },
            { value: '50+', label: 'Awards Won' }
          ].map((stat, index) => (
            <div key={index} className="stat-item" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <p className="scroll-text">Scroll to explore</p>
        <div className="scroll-line"></div>
      </div>
      
      <div className="hero-camera-effect">
        <div className="camera-shutter"></div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  const [activeTimeline, setActiveTimeline] = useState(0);
  
  const timelineItems = [
    { year: '2008', title: 'Foundation', desc: 'Started with passion and a single camera' },
    { year: '2012', title: 'First Studio', desc: 'Opened our first professional studio' },
    { year: '2016', title: 'International Recognition', desc: 'Won first international award' },
    { year: '2020', title: 'Digital Expansion', desc: 'Launched virtual photoshoot services' },
    { year: '2023', title: 'Present Day', desc: 'Serving clients worldwide' }
  ];
  
  return (
    <section id="about" className="about">
      <div className="section-light-leak"></div>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-underline">Our Photography Journey</span>
          </h2>
          <p className="section-subtitle">Capturing moments since 2008</p>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <div className="text-block animated-text">
              <p>
                At <span className="text-highlight">LensCraft</span>, we believe every moment has a story worth telling. 
                Our passion is to capture those fleeting instants and transform 
                them into <span className="text-highlight">timeless memories</span>.
              </p>
              <p>
                With over 15 years of experience, our team of professional 
                photographers specializes in a wide range of photography styles, 
                from portrait and wedding to landscape and commercial photography.
              </p>
            </div>
            
            <div className="timeline">
              <div className="timeline-track">
                <div 
                  className="timeline-progress" 
                  style={{ width: `${(activeTimeline / (timelineItems.length - 1)) * 100}%` }}
                ></div>
              </div>
              
              <div className="timeline-items">
                {timelineItems.map((item, index) => (
                  <div 
                    key={index}
                    className={`timeline-item ${index === activeTimeline ? 'active' : ''} ${index < activeTimeline ? 'passed' : ''}`}
                    onClick={() => setActiveTimeline(index)}
                    onMouseEnter={() => setActiveTimeline(index)}
                  >
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <div className="timeline-year">{item.year}</div>
                      <div className="timeline-title">{item.title}</div>
                      <div className="timeline-desc">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="about-visual">
            <div className="camera-model">
              <div className="camera-body">
                <div className="camera-lens">
                  <div className="lens-glass"></div>
                  <div className="lens-aperture"></div>
                </div>
                <div className="camera-viewfinder"></div>
              </div>
              <div className="camera-flash"></div>
            </div>
            <div className="film-strip">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="film-frame"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Gallery Section - FIXED useCallback for navigateImage
const GallerySection = () => {
  const galleryImages = [
    { 
      id: 1, 
      category: 'portrait', 
      title: 'Portrait Series',
      description: 'Capturing the essence of personality through thoughtful composition',
      camera: 'Canon EOS R5',
      lens: 'RF 85mm f/1.2',
      aperture: 'f/1.8',
      shutter: '1/250',
      iso: '200'
    },
    { 
      id: 2, 
      category: 'nature', 
      title: 'Nature Wonders',
      description: 'The beauty of wilderness captured at golden hour',
      camera: 'Nikon Z7 II',
      lens: 'NIKKOR Z 24-70mm f/2.8',
      aperture: 'f/8',
      shutter: '1/125',
      iso: '100'
    },
    { 
      id: 3, 
      category: 'urban', 
      title: 'Urban Exploration',
      description: 'Cityscapes and architectural marvels',
      camera: 'Sony A7 IV',
      lens: 'FE 16-35mm f/2.8 GM',
      aperture: 'f/4',
      shutter: '1/500',
      iso: '400'
    },
    { 
      id: 4, 
      category: 'wedding', 
      title: 'Wedding Moments',
      description: 'Emotional and timeless wedding photography',
      camera: 'Canon EOS R6',
      lens: 'RF 50mm f/1.2',
      aperture: 'f/2.0',
      shutter: '1/200',
      iso: '800'
    },
    { 
      id: 5, 
      category: 'portrait', 
      title: 'Emotional Portraits',
      description: 'Deeply personal and expressive portrait sessions',
      camera: 'Fujifilm X-T4',
      lens: 'XF 56mm f/1.2',
      aperture: 'f/1.4',
      shutter: '1/320',
      iso: '160'
    },
    { 
      id: 6, 
      category: 'nature', 
      title: 'Landscape Beauty',
      description: 'Breathtaking vistas and natural landscapes',
      camera: 'Nikon D850',
      lens: 'NIKKOR 14-24mm f/2.8',
      aperture: 'f/11',
      shutter: '1/60',
      iso: '64'
    },
    { 
      id: 7, 
      category: 'commercial', 
      title: 'Brand Stories',
      description: 'Professional commercial photography for brands',
      camera: 'Sony A1',
      lens: 'FE 24-70mm f/2.8 GM',
      aperture: 'f/5.6',
      shutter: '1/200',
      iso: '200'
    },
    { 
      id: 8, 
      category: 'urban', 
      title: 'City Lights',
      description: 'Urban photography at night with creative lighting',
      camera: 'Canon EOS R5',
      lens: 'RF 35mm f/1.8',
      aperture: 'f/2.8',
      shutter: '1/30',
      iso: '3200'
    }
  ];
  
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  
  const categories = [
    { id: 'all', label: 'All', icon: '🖼️' },
    { id: 'portrait', label: 'Portrait', icon: '👤' },
    { id: 'nature', label: 'Nature', icon: '🌿' },
    { id: 'urban', label: 'Urban', icon: '🏙️' },
    { id: 'wedding', label: 'Wedding', icon: '💍' },
    { id: 'commercial', label: 'Commercial', icon: '💼' }
  ];
  
  const filteredItems = activeFilter === 'all' 
    ? galleryImages 
    : galleryImages.filter(item => item.category === activeFilter);
  
  // FIXED: useCallback untuk navigateImage
  const navigateImage = useCallback((direction) => {
    const newIndex = (activeImage + direction + filteredItems.length) % filteredItems.length;
    setActiveImage(newIndex);
  }, [activeImage, filteredItems.length]);
  
  const openLightbox = (index) => {
    setActiveImage(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };
  
  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };
  
  // FIXED: navigateImage ditambahkan ke dependencies
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateImage(-1);
      if (e.key === 'ArrowRight') navigateImage(1);
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, navigateImage]); // navigateImage ditambahkan di sini
  
  // Get image URL based on category
  const getImageUrl = (category, id) => {
    const baseUrls = {
      portrait: `https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=${id}`,
      nature: `https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=${id}`,
      urban: `https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=${id}`,
      wedding: `https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=${id}`,
      commercial: `https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=${id}`
    };
    
    return baseUrls[category] || baseUrls.portrait;
  };
  
  return (
    <section id="gallery" className="gallery">
      <div className="gallery-light-effect"></div>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-underline">Visual Portfolio</span>
          </h2>
          <p className="section-subtitle">A collection of moments captured through our lens</p>
        </div>
        
        <div className="gallery-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              <span className="filter-icon">{category.icon}</span>
              <span className="filter-label">{category.label}</span>
            </button>
          ))}
        </div>
        
        <div className="gallery-grid">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className={`gallery-item ${item.category}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openLightbox(index)}
            >
              <div 
                className="gallery-item-inner"
                style={{ 
                  backgroundImage: `linear-gradient(45deg, rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${getImageUrl(item.category, item.id)})`
                }}
              >
                <div className="gallery-badge">
                  <span className="category-badge">{item.category}</span>
                </div>
                <div className="gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>Click to view details</p>
                  <div className="zoom-icon">🔍</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="gallery-controls">
          <button className="btn-load-more">
            Load More Images
            <span className="load-icon">⤵</span>
          </button>
        </div>
      </div>
      
      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="lightbox-overlay" onClick={closeLightbox}>
          <div className="lightbox-container">
            <button 
              className="lightbox-close" 
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              ✕
            </button>
            
            <button 
              className="lightbox-nav prev" 
              onClick={(e) => {
                e.stopPropagation();
                navigateImage(-1);
              }}
              aria-label="Previous image"
            >
              ‹
            </button>
            
            <button 
              className="lightbox-nav next" 
              onClick={(e) => {
                e.stopPropagation();
                navigateImage(1);
              }}
              aria-label="Next image"
            >
              ›
            </button>
            
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-image-container">
                <div 
                  className="lightbox-image"
                  style={{ 
                    backgroundImage: `url(${getImageUrl(filteredItems[activeImage].category, filteredItems[activeImage].id)})`
                  }}
                >
                  <div className="image-overlay">
                    <div className="image-title">{filteredItems[activeImage].title}</div>
                    <div className="image-description">{filteredItems[activeImage].description}</div>
                  </div>
                </div>
              </div>
              
              <div className="lightbox-info">
                <div className="info-header">
                  <h3>{filteredItems[activeImage].title}</h3>
                  <div className="image-counter">
                    {activeImage + 1} / {filteredItems.length}
                  </div>
                </div>
                
                <p className="image-description-full">
                  {filteredItems[activeImage].description}
                </p>
                
                <div className="camera-specs">
                  <div className="spec">
                    <span className="spec-label">Camera:</span>
                    <span className="spec-value">{filteredItems[activeImage].camera}</span>
                  </div>
                  <div className="spec">
                    <span className="spec-label">Lens:</span>
                    <span className="spec-value">{filteredItems[activeImage].lens}</span>
                  </div>
                  <div className="spec-row">
                    <div className="spec">
                      <span className="spec-label">Aperture:</span>
                      <span className="spec-value">{filteredItems[activeImage].aperture}</span>
                    </div>
                    <div className="spec">
                      <span className="spec-label">Shutter:</span>
                      <span className="spec-value">{filteredItems[activeImage].shutter}s</span>
                    </div>
                    <div className="spec">
                      <span className="spec-label">ISO:</span>
                      <span className="spec-value">{filteredItems[activeImage].iso}</span>
                    </div>
                  </div>
                </div>
                
                <div className="lightbox-thumbnails">
                  {filteredItems.map((item, index) => (
                    <div
                      key={item.id}
                      className={`thumbnail ${index === activeImage ? 'active' : ''}`}
                      onClick={() => setActiveImage(index)}
                      style={{ 
                        backgroundImage: `url(${getImageUrl(item.category, item.id)})`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

// Services Section
const ServicesSection = () => {
  const services = [
    {
      title: 'Portrait Photography',
      description: 'Capturing personality and emotion in every shot',
      icon: '👤',
      features: ['Studio Session', 'Outdoor Session', 'Professional Editing'],
      price: '$299'
    },
    {
      title: 'Wedding Photography',
      description: 'Documenting your special day with elegance and care',
      icon: '💍',
      features: ['Full Day Coverage', 'Album Design', 'Online Gallery'],
      price: '$1,999'
    },
    {
      title: 'Landscape Photography',
      description: 'Showcasing the beauty of nature and urban environments',
      icon: '🏞️',
      features: ['Location Scouting', 'Golden Hour Shoots', 'Print Services'],
      price: '$499'
    },
    {
      title: 'Commercial Photography',
      description: 'Professional images for brands and businesses',
      icon: '🏢',
      features: ['Product Shots', 'Brand Story', 'Social Media Kit'],
      price: '$799'
    }
  ];
  
  const [hoveredService, setHoveredService] = useState(null);
  
  return (
    <section id="services" className="services">
      <div className="section-aperture"></div>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-underline">Our Photography Services</span>
          </h2>
          <p className="section-subtitle">Professional packages tailored to your needs</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`service-card ${hoveredService === index ? 'hovered' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              onTouchStart={() => setHoveredService(index)}
              onTouchEnd={() => setHoveredService(null)}
            >
              <div className="service-card-inner">
                <div className="service-icon">{service.icon}</div>
                <div className="service-price">{service.price}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                
                <div className="service-features">
                  {service.features.map((feature, fIndex) => (
                    <div key={fIndex} className="feature">
                      <span className="feature-check">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <a href="#contact" className="service-link">
                  <span>Book This Package</span>
                  <span className="link-arrow">→</span>
                </a>
              </div>
              
              <div className="service-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Wedding Client',
      text: 'The photos from our wedding day are absolutely stunning! LensCraft captured every special moment perfectly.',
      rating: 5,
      image: '👰'
    },
    {
      name: 'Michael Chen',
      role: 'Business Owner',
      text: 'Professional, creative, and delivered beyond expectations. Our brand photos have increased engagement by 40%.',
      rating: 5,
      image: '💼'
    },
    {
      name: 'Emma Rodriguez',
      role: 'Portrait Session',
      text: 'I\'ve never felt more comfortable in front of a camera. The results were natural and beautiful!',
      rating: 5,
      image: '👩'
    }
  ];
  
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [testimonials.length]);
  
  const goToTestimonial = (index) => {
    setActiveTestimonial(index);
  };
  
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-underline">Client Stories</span>
          </h2>
          <p className="section-subtitle">What our clients say about our work</p>
        </div>
        
        <div className="testimonials-container">
          <div className="testimonial-track">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`testimonial-card ${index === activeTestimonial ? 'active' : ''}`}
              >
                <div className="testimonial-content">
                  <div className="quote-icon">❝</div>
                  <p className="testimonial-text">{testimonial.text}</p>
                  <div className="testimonial-rating">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="star">★</span>
                    ))}
                  </div>
                  <div className="testimonial-author">
                    <div className="author-image">{testimonial.image}</div>
                    <div className="author-info">
                      <h4>{testimonial.name}</h4>
                      <p>{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === activeTestimonial ? 'active' : ''}`}
                onClick={() => goToTestimonial(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'portrait',
    date: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    if (!formData.message.trim()) errors.message = 'Message is required';
    
    return errors;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length === 0) {
      console.log('Form submitted:', formData);
      setSubmitted(true);
      
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'portrait',
          date: '',
          message: ''
        });
      }, 3000);
    } else {
      setFormErrors(errors);
    }
  };
  
  return (
    <section id="contact" className="contact">
      <div className="contact-light-leak"></div>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-underline">Ready to Capture Your Story?</span>
          </h2>
          <p className="section-subtitle">Let's create something amazing together</p>
        </div>
        
        <div className="contact-content">
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <div>
                <h4>Studio Location</h4>
                <p>123 Photography Street, Creative City, CC 10001</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📧</div>
              <div>
                <h4>Email Us</h4>
                <p>hello@lenscraft.com</p>
                <p>bookings@lenscraft.com</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">📞</div>
              <div>
                <h4>Call Us</h4>
                <p>+1 (234) 567-8900</p>
                <p>Mon-Fri: 9AM-6PM</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon">💬</div>
              <div>
                <h4>Social Media</h4>
                <div className="social-links">
                  <a href="#instagram" className="social-link">Instagram</a>
                  <a href="#facebook" className="social-link">Facebook</a>
                  <a href="#pinterest" className="social-link">Pinterest</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container">
            {submitted ? (
              <div className="success-message">
                <div className="success-icon">✓</div>
                <h3>Message Sent Successfully!</h3>
                <p>We'll get back to you within 24 hours.</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      className={formErrors.name ? 'error' : ''}
                    />
                    {formErrors.name && <span className="error-message">{formErrors.name}</span>}
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      className={formErrors.email ? 'error' : ''}
                    />
                    {formErrors.email && <span className="error-message">{formErrors.email}</span>}
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone Number (Optional)"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                  >
                    <option value="portrait">Portrait Photography</option>
                    <option value="wedding">Wedding Photography</option>
                    <option value="landscape">Landscape Photography</option>
                    <option value="commercial">Commercial Photography</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className={formErrors.message ? 'error' : ''}
                  ></textarea>
                  {formErrors.message && <span className="error-message">{formErrors.message}</span>}
                </div>
                
                <button type="submit" className="btn btn-submit">
                  <span className="submit-text">Send Message</span>
                  <span className="submit-icon">📤</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Back to Top Button
const BackToTopButton = ({ scrollY }) => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    setVisible(scrollY > 300);
  }, [scrollY]);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  return (
    <button 
      className={`back-to-top ${visible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <span className="arrow-up">↑</span>
      <span className="camera-icon">📷</span>
    </button>
  );
};

// Footer Component
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-light-leak"></div>
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">📷</span>
              <div>
                <h2 className="logo-text">LensCraft</h2>
                <p className="logo-tagline">Capturing moments, creating memories.</p>
              </div>
            </div>
            <p className="footer-about">
              Professional photography studio specializing in capturing life's most precious moments with creativity and passion.
            </p>
            <div className="footer-social">
              <a href="#instagram" className="social-button">📷 Instagram</a>
              <a href="#facebook" className="social-button">👍 Facebook</a>
              <a href="#pinterest" className="social-button">📌 Pinterest</a>
            </div>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#gallery">Portfolio</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            
            <div className="link-group">
              <h4>Services</h4>
              <ul>
                <li><a href="#portrait">Portrait Photography</a></li>
                <li><a href="#wedding">Wedding Photography</a></li>
                <li><a href="#landscape">Landscape Photography</a></li>
                <li><a href="#commercial">Commercial Photography</a></li>
                <li><a href="#editing">Photo Editing</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} LensCraft Photography. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  
  useEffect(() => {
    setTimeout(() => setLoaded(true), 300);
    
    const handleScroll = () => {
      setScrollY(window.pageYOffset);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="App">
      <ParticlesBackground />
      <Header activeTab={activeTab} setActiveTab={setActiveTab} scrollY={scrollY} />
      <main>
        <HeroSection loaded={loaded} scrollY={scrollY} />
        <AboutSection />
        <GallerySection />
        <ServicesSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <BackToTopButton scrollY={scrollY} />
      <Footer />
    </div>
  );
}

export default App;
