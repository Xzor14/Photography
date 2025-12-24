import React, { useState, useEffect, useCallback } from 'react';
import './Header.css';

function Header({ activeTab, setActiveTab, scrollY }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  
  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'about', label: 'About', icon: '👁️' },
    { id: 'gallery', label: 'Gallery', icon: '🖼️' },
    { id: 'services', label: 'Services', icon: '✨' },
    { id: 'testimonials', label: 'Testimonials', icon: '💬' },
    { id: 'contact', label: 'Contact', icon: '✉️' }
  ];
  
  // Check device type
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Handle scroll effects
  useEffect(() => {
    setHeaderScrolled(scrollY > 50);
    
    // Hide/show header on scroll
    if (scrollY > 100 && scrollY > lastScrollY && !menuOpen) {
      document.querySelector('.header').style.transform = 'translateY(-100%)';
    } else {
      document.querySelector('.header').style.transform = 'translateY(0)';
    }
    
    setLastScrollY(scrollY);
  }, [scrollY, lastScrollY, menuOpen]);
  
  const handleNavClick = useCallback((id) => {
    setActiveTab(id);
    setMenuOpen(false);
    
    // Smooth scroll to section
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
  
  // Close menu on ESC key
  useEffect(() => {
    const handleEscKey = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    
    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [menuOpen]);
  
  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [menuOpen]);
  
  return (
    <header className={`header ${headerScrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="container">
        <div className="logo" onClick={() => handleNavClick('home')}>
          <span className="logo-icon">📷</span>
          <div className="logo-text">
            <h1 className="logo-title">LensCraft</h1>
            <div className="logo-subtitle">PHOTOGRAPHY</div>
          </div>
        </div>
        
        {/* Mobile menu toggle */}
        <button 
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className="toggle-line"></span>
          <span className="toggle-line"></span>
          <span className="toggle-line"></span>
        </button>
        
        {/* Desktop Navigation */}
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-list">
            {navItems.map(item => (
              <li key={item.id} className="nav-item">
                <a 
                  href={`#${item.id}`} 
                  className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={activeTab === item.id ? 'page' : undefined}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-underline"></span>
                </a>
              </li>
            ))}
          </ul>
          
          {/* Mobile contact info */}
          {isMobile && menuOpen && (
            <div className="mobile-contact">
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span className="contact-text">+1 (234) 567-8900</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span className="contact-text">hello@lenscraft.com</span>
              </div>
              <button className="mobile-book-btn" onClick={() => handleNavClick('contact')}>
                Book a Session
              </button>
            </div>
          )}
        </nav>
        
        {/* CTA Button (Desktop only) */}
        {!isMobile && (
          <button 
            className="header-cta"
            onClick={() => handleNavClick('contact')}
          >
            <span className="cta-icon">📅</span>
            <span className="cta-text">Book Now</span>
          </button>
        )}
      </div>
      
      {/* Mobile menu overlay */}
      {menuOpen && (
        <div 
          className="menu-overlay" 
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
}

export default React.memo(Header);
