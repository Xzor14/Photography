import React, { useState, useEffect } from 'react';
import './Footer.css';

function Footer() {
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [activeLink, setActiveLink] = useState(null);
  
  const footerLinks = {
    company: [
      { label: 'About Us', url: '#about' },
      { label: 'Our Team', url: '#team' },
      { label: 'Careers', url: '#careers' },
      { label: 'Press', url: '#press' },
      { label: 'Blog', url: '#blog' }
    ],
    services: [
      { label: 'Portrait Photography', url: '#portrait' },
      { label: 'Wedding Photography', url: '#wedding' },
      { label: 'Commercial Photography', url: '#commercial' },
      { label: 'Event Photography', url: '#event' },
      { label: 'Photo Editing', url: '#editing' }
    ],
    resources: [
      { label: 'Portfolio', url: '#gallery' },
      { label: 'Pricing', url: '#pricing' },
      { label: 'Testimonials', url: '#testimonials' },
      { label: 'FAQ', url: '#faq' },
      { label: 'Contact', url: '#contact' }
    ],
    legal: [
      { label: 'Privacy Policy', url: '#privacy' },
      { label: 'Terms of Service', url: '#terms' },
      { label: 'Cookie Policy', url: '#cookies' },
      { label: 'Copyright', url: '#copyright' },
      { label: 'Sitemap', url: '#sitemap' }
    ]
  };
  
  const socialMedia = [
    { platform: 'Instagram', icon: '📷', url: '#', color: '#E4405F' },
    { platform: 'Facebook', icon: '👍', url: '#', color: '#1877F2' },
    { platform: 'Twitter', icon: '🐦', url: '#', color: '#1DA1F2' },
    { platform: 'Pinterest', icon: '📌', url: '#', color: '#BD081C' },
    { platform: 'YouTube', icon: '🎥', url: '#', color: '#FF0000' },
    { platform: 'LinkedIn', icon: '💼', url: '#', color: '#0A66C2' }
  ];
  
  const contactInfo = [
    { icon: '📍', text: '123 Photography Street, Creative City, CC 10001' },
    { icon: '📞', text: '+1 (234) 567-8900' },
    { icon: '📧', text: 'hello@lenscraft.com' },
    { icon: '⏰', text: 'Mon-Fri: 9AM-6PM | Sat: 10AM-4PM' }
  ];
  
  const awards = [
    { name: 'Best Photography 2023', icon: '🏆' },
    { name: 'Client Choice Award', icon: '⭐' },
    { name: 'Creative Excellence', icon: '🎨' },
    { name: '5-Star Rated', icon: '★★★★★' }
  ];
  
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);
  
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail && /\S+@\S+\.\S+/.test(newsletterEmail)) {
      console.log('Newsletter subscription:', newsletterEmail);
      setIsSubscribed(true);
      setNewsletterEmail('');
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubscribed(false), 5000);
    }
  };
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  return (
    <footer className="footer">
      {/* Decorative Elements */}
      <div className="footer-decoration">
        <div className="decoration-film">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="film-perf"></div>
          ))}
        </div>
        <div className="decoration-aperture"></div>
      </div>
      
      <div className="container">
        {/* Main Footer Content */}
        <div className="footer-main">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="brand-logo" onClick={scrollToTop}>
              <span className="logo-icon">📷</span>
              <div className="logo-text">
                <h2 className="logo-title">LensCraft</h2>
                <p className="logo-tagline">Capturing moments, creating memories</p>
              </div>
            </div>
            
            <p className="brand-description">
              Professional photography studio specializing in capturing life's most precious 
              moments with creativity, passion, and technical excellence since 2008.
            </p>
            
            {/* Awards */}
            <div className="brand-awards">
              {awards.map((award, index) => (
                <div key={index} className="award-badge">
                  <span className="award-icon">{award.icon}</span>
                  <span className="award-name">{award.name}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Links Columns */}
          <div className="footer-links">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="link-column">
                <h3 className="column-title">{category.charAt(0).toUpperCase() + category.slice(1)}</h3>
                <ul className="column-links">
                  {links.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.url}
                        className={`footer-link ${activeLink === `${category}-${index}` ? 'active' : ''}`}
                        onClick={() => setActiveLink(`${category}-${index}`)}
                        onMouseEnter={() => setActiveLink(`${category}-${index}`)}
                        onMouseLeave={() => setActiveLink(null)}
                      >
                        <span className="link-dot"></span>
                        <span className="link-text">{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          {/* Newsletter Column */}
          <div className="footer-newsletter">
            <h3 className="newsletter-title">Stay Inspired</h3>
            <p className="newsletter-subtitle">
              Subscribe to our newsletter for photography tips, special offers, and updates
            </p>
            
            {isSubscribed ? (
              <div className="newsletter-success">
                <span className="success-icon">✓</span>
                <p className="success-message">
                  Thank you for subscribing! Check your email for confirmation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                <div className="form-group">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="newsletter-input"
                    required
                  />
                  <button type="submit" className="subscribe-btn">
                    <span className="btn-icon">✉️</span>
                    <span className="btn-text">Subscribe</span>
                  </button>
                </div>
                <p className="form-note">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </form>
            )}
            
            {/* Contact Info */}
            <div className="contact-info">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-item">
                  <span className="contact-icon">{info.icon}</span>
                  <span className="contact-text">{info.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Divider */}
        <div className="footer-divider">
          <div className="divider-line"></div>
          <div className="divider-camera">📷</div>
          <div className="divider-line"></div>
        </div>
        
        {/* Bottom Footer */}
        <div className="footer-bottom">
          {/* Social Media */}
          <div className="social-media">
            <h4 className="social-title">Follow Our Journey</h4>
            <div className="social-icons">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="social-icon"
                  style={{ backgroundColor: social.color }}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.platform}`}
                >
                  {social.icon}
                  <div className="social-tooltip">{social.platform}</div>
                </a>
              ))}
            </div>
          </div>
          
          {/* Payment Methods */}
          <div className="payment-methods">
            <h4 className="payment-title">We Accept</h4>
            <div className="payment-icons">
              {['💳', '💰', '🏦', '💵', '💎'].map((icon, index) => (
                <div key={index} className="payment-icon">{icon}</div>
              ))}
            </div>
          </div>
          
          {/* Copyright */}
          <div className="copyright-section">
            <p className="copyright-text">
              &copy; {currentYear} LensCraft Photography. All rights reserved.
            </p>
            <div className="legal-links">
              <a href="#privacy" className="legal-link">Privacy Policy</a>
              <span className="link-separator">•</span>
              <a href="#terms" className="legal-link">Terms of Service</a>
              <span className="link-separator">•</span>
              <a href="#cookies" className="legal-link">Cookie Policy</a>
            </div>
          </div>
          
          {/* Back to Top */}
          <button 
            className="footer-back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span className="back-icon">↑</span>
            <span className="back-text">Back to Top</span>
          </button>
        </div>
      </div>
      
      {/* Footer Wave */}
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="currentColor"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="currentColor"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
        </svg>
      </div>
    </footer>
  );
}

export default React.memo(Footer);
