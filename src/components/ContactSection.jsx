import React, { useState, useEffect, useRef } from 'react';
import './ContactSection.css';

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'portrait',
    date: '',
    message: '',
    budget: '500-1000'
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeField, setActiveField] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  
  const services = [
    { value: 'portrait', label: 'Portrait Photography', icon: '👤' },
    { value: 'wedding', label: 'Wedding Photography', icon: '💍' },
    { value: 'landscape', label: 'Landscape Photography', icon: '🏞️' },
    { value: 'commercial', label: 'Commercial Photography', icon: '🏢' },
    { value: 'event', label: 'Event Photography', icon: '🎉' },
    { value: 'editorial', label: 'Editorial Photography', icon: '📰' }
  ];
  
  const budgets = [
    { value: 'under-500', label: 'Under $500' },
    { value: '500-1000', label: '$500 - $1,000' },
    { value: '1000-2500', label: '$1,000 - $2,500' },
    { value: '2500-5000', label: '$2,500 - $5,000' },
    { value: '5000+', label: '$5,000+' }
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
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };
  
  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (formData.phone && !/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      errors.phone = 'Please enter a valid phone number';
    }
    
    if (!formData.message.trim()) {
      errors.message = 'Please tell us about your project';
    } else if (formData.message.length < 10) {
      errors.message = 'Message must be at least 10 characters';
    }
    
    return errors;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Scroll to first error
      const firstError = Object.keys(errors)[0];
      document.querySelector(`[name="${firstError}"]`)?.scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Form submitted:', formData);
      
      // Show success message
      setSubmitSuccess(true);
      
      // Reset form after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'portrait',
          date: '',
          message: '',
          budget: '500-1000'
        });
      }, 5000);
      
    } catch (error) {
      console.error('Submission error:', error);
      setFormErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const contactInfo = [
    {
      icon: '📍',
      title: 'Visit Our Studio',
      details: ['123 Photography Street', 'Creative City, CC 10001', 'United States'],
      color: '#6a11cb'
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+1 (234) 567-8900', 'Mon-Fri: 9AM-6PM EST', 'Sat: 10AM-4PM EST'],
      color: '#2196f3'
    },
    {
      icon: '📧',
      title: 'Email Us',
      details: ['hello@lenscraft.com', 'bookings@lenscraft.com', 'Response within 24h'],
      color: '#4caf50'
    },
    {
      icon: '💬',
      title: 'Social Media',
      details: ['Instagram: @lenscraft', 'Facebook: /lenscraft', 'Pinterest: @lenscraft'],
      color: '#ff9800'
    }
  ];
  
  const socialLinks = [
    { platform: 'Instagram', icon: '📷', url: '#', color: '#E4405F' },
    { platform: 'Facebook', icon: '👍', url: '#', color: '#1877F2' },
    { platform: 'Twitter', icon: '🐦', url: '#', color: '#1DA1F2' },
    { platform: 'Pinterest', icon: '📌', url: '#', color: '#BD081C' },
    { platform: 'YouTube', icon: '🎥', url: '#', color: '#FF0000' }
  ];
  
  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="contact-background">
        <div className="bg-envelope">✉️</div>
        <div className="bg-dots"></div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-text">
              Let's <span className="highlight">Create</span> Together
            </span>
          </h2>
          <p className="section-subtitle">
            Get in touch to discuss your photography project and bring your vision to life
          </p>
        </div>
        
        <div className="contact-content">
          {/* Left Column - Contact Info */}
          <div className={`contact-info ${isVisible ? 'visible' : ''}`}>
            <div className="info-header">
              <h3 className="info-title">Get in Touch</h3>
              <p className="info-subtitle">
                We'd love to hear about your project and discuss how we can help
              </p>
            </div>
            
            {/* Contact Cards */}
            <div className="info-cards">
              {contactInfo.map((info, index) => (
                <div 
                  key={index}
                  className="info-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="card-icon" style={{ color: info.color }}>
                    {info.icon}
                  </div>
                  <div className="card-content">
                    <h4 className="card-title">{info.title}</h4>
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="card-detail">{detail}</p>
                    ))}
                  </div>
                  <div className="card-glow" style={{ backgroundColor: info.color }}></div>
                </div>
              ))}
            </div>
            
            {/* Social Links */}
            <div className="social-section">
              <h4 className="social-title">Follow Our Journey</h4>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="social-link"
                    style={{ 
                      backgroundColor: social.color,
                      animationDelay: `${index * 0.05}s`
                    }}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${social.platform}`}
                  >
                    <span className="social-icon">{social.icon}</span>
                    <span className="social-platform">{social.platform}</span>
                  </a>
                ))}
              </div>
            </div>
            
            {/* Map Preview */}
            <div className="map-preview">
              <div className="map-placeholder">
                <div className="map-marker">
                  <span className="marker-icon">📍</span>
                  <div className="marker-pulse"></div>
                </div>
                <div className="map-address">
                  <h5>Our Studio Location</h5>
                  <p>123 Photography Street, Creative City</p>
                </div>
              </div>
              <button className="view-map-btn">
                <span className="btn-icon">🗺️</span>
                <span className="btn-text">View on Google Maps</span>
              </button>
            </div>
          </div>
          
          {/* Right Column - Contact Form */}
          <div className={`contact-form-container ${isVisible ? 'visible' : ''}`}>
            {submitSuccess ? (
              <div className="success-message">
                <div className="success-icon">
                  <span className="check-mark">✓</span>
                  <div className="success-rings">
                    <div className="ring ring-1"></div>
                    <div className="ring ring-2"></div>
                    <div className="ring ring-3"></div>
                  </div>
                </div>
                <h3 className="success-title">Message Sent Successfully!</h3>
                <p className="success-text">
                  Thank you for reaching out! We've received your message and will get back to you within 24 hours.
                </p>
                <div className="success-details">
                  <div className="detail-item">
                    <span className="detail-label">Reference ID:</span>
                    <span className="detail-value">LC-{Date.now().toString().slice(-6)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Expected Response:</span>
                    <span className="detail-value">Within 24 hours</span>
                  </div>
                </div>
                <button 
                  className="new-message-btn"
                  onClick={() => setSubmitSuccess(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-header">
                  <h3 className="form-title">Send Us a Message</h3>
                  <p className="form-subtitle">
                    Fill out the form below and we'll get back to you as soon as possible
                  </p>
                </div>
                
                {/* Form Fields */}
                <div className="form-grid">
                  {/* Name Field */}
                  <div className={`form-group ${activeField === 'name' ? 'focused' : ''} ${formErrors.name ? 'error' : ''}`}>
                    <label htmlFor="name" className="form-label">
                      <span className="label-icon">👤</span>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setActiveField('name')}
                      onBlur={() => setActiveField(null)}
                      className="form-input"
                      placeholder="John Doe"
                      required
                    />
                    {formErrors.name && (
                      <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        {formErrors.name}
                      </div>
                    )}
                  </div>
                  
                  {/* Email Field */}
                  <div className={`form-group ${activeField === 'email' ? 'focused' : ''} ${formErrors.email ? 'error' : ''}`}>
                    <label htmlFor="email" className="form-label">
                      <span className="label-icon">📧</span>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setActiveField('email')}
                      onBlur={() => setActiveField(null)}
                      className="form-input"
                      placeholder="john@example.com"
                      required
                    />
                    {formErrors.email && (
                      <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        {formErrors.email}
                      </div>
                    )}
                  </div>
                  
                  {/* Phone Field */}
                  <div className={`form-group ${activeField === 'phone' ? 'focused' : ''} ${formErrors.phone ? 'error' : ''}`}>
                    <label htmlFor="phone" className="form-label">
                      <span className="label-icon">📞</span>
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setActiveField('phone')}
                      onBlur={() => setActiveField(null)}
                      className="form-input"
                      placeholder="+1 (234) 567-8900"
                    />
                    {formErrors.phone && (
                      <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        {formErrors.phone}
                      </div>
                    )}
                  </div>
                  
                  {/* Date Field */}
                  <div className={`form-group ${activeField === 'date' ? 'focused' : ''}`}>
                    <label htmlFor="date" className="form-label">
                      <span className="label-icon">📅</span>
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      onFocus={() => setActiveField('date')}
                      onBlur={() => setActiveField(null)}
                      className="form-input"
                    />
                  </div>
                </div>
                
                {/* Service Selection */}
                <div className="form-section">
                  <label className="section-label">
                    <span className="label-icon">✨</span>
                    What type of photography do you need? *
                  </label>
                  <div className="service-options">
                    {services.map((service) => (
                      <label 
                        key={service.value}
                        className={`service-option ${formData.service === service.value ? 'selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="service"
                          value={service.value}
                          checked={formData.service === service.value}
                          onChange={handleChange}
                          className="option-input"
                        />
                        <span className="option-icon">{service.icon}</span>
                        <span className="option-label">{service.label}</span>
                        <div className="option-glow"></div>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Budget Selection */}
                <div className="form-section">
                  <label className="section-label">
                    <span className="label-icon">💰</span>
                    What's your budget range? *
                  </label>
                  <div className="budget-options">
                    {budgets.map((budget) => (
                      <label 
                        key={budget.value}
                        className={`budget-option ${formData.budget === budget.value ? 'selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="budget"
                          value={budget.value}
                          checked={formData.budget === budget.value}
                          onChange={handleChange}
                          className="option-input"
                        />
                        <span className="option-label">{budget.label}</span>
                        <div className="option-glow"></div>
                      </label>
                    ))}
                  </div>
                </div>
                
                {/* Message Field */}
                <div className={`form-group message-group ${activeField === 'message' ? 'focused' : ''} ${formErrors.message ? 'error' : ''}`}>
                  <label htmlFor="message" className="form-label">
                    <span className="label-icon">💬</span>
                    Tell us about your project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setActiveField('message')}
                    onBlur={() => setActiveField(null)}
                    className="form-textarea"
                    placeholder="Describe your project, special requirements, timeline, or any questions you have..."
                    rows="5"
                    required
                  />
                  <div className="textarea-footer">
                    <span className="char-count">
                      {formData.message.length} / 500 characters
                    </span>
                    {formErrors.message && (
                      <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        {formErrors.message}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Submit Button */}
                <div className="form-actions">
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <span className="btn-icon">📤</span>
                        Send Message
                      </>
                    )}
                    <div className="btn-glow"></div>
                  </button>
                  
                  <p className="form-note">
                    * Required fields. We respect your privacy and will never share your information.
                  </p>
                </div>
                
                {formErrors.submit && (
                  <div className="submit-error">
                    <span className="error-icon">❌</span>
                    {formErrors.submit}
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
        
        {/* Quick Contact Bar */}
        <div className={`quick-contact ${isVisible ? 'visible' : ''}`}>
          <div className="quick-content">
            <div className="quick-text">
              <h4 className="quick-title">Need Immediate Assistance?</h4>
              <p className="quick-subtitle">Call us now or schedule a quick consultation</p>
            </div>
            <div className="quick-actions">
              <a href="tel:+12345678900" className="quick-call">
                <span className="call-icon">📞</span>
                <span className="call-text">Call Now: +1 (234) 567-8900</span>
              </a>
              <button className="quick-schedule">
                <span className="schedule-icon">📅</span>
                <span className="schedule-text">Schedule a Call</span>
              </button>
            </div>
          </div>
          <div className="quick-decoration">
            <div className="decoration-dot"></div>
            <div className="decoration-dot"></div>
            <div className="decoration-dot"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(ContactSection);
