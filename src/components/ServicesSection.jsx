import React, { useState, useEffect, useRef } from 'react';
import './ServicesSection.css';

function ServicesSection() {
  const [activeService, setActiveService] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const sectionRef = useRef(null);
  
  const services = [
    {
      id: 'portrait',
      title: 'Portrait Photography',
      description: 'Capture personality and emotion with professional portrait sessions',
      icon: '👤',
      features: [
        'Studio & Outdoor Sessions',
        'Professional Lighting Setup',
        'Multiple Outfit Changes',
        'Digital Editing & Retouching',
        'High-Resolution Digital Files',
        'Printing Services Available'
      ],
      price: 'From $299',
      duration: '2-4 Hours',
      delivery: '7-10 Days',
      color: '#6a11cb'
    },
    {
      id: 'wedding',
      title: 'Wedding Photography',
      description: 'Document your special day with elegance and storytelling expertise',
      icon: '💍',
      features: [
        'Full Day Coverage',
        'Two Photographers',
        'Engagement Session',
        'Custom Wedding Album',
        'Online Gallery',
        'Print Rights'
      ],
      price: 'From $1,999',
      duration: '8-12 Hours',
      delivery: '4-6 Weeks',
      color: '#ff4081'
    },
    {
      id: 'landscape',
      title: 'Landscape Photography',
      description: 'Capture breathtaking natural and urban landscapes',
      icon: '🏞️',
      features: [
        'Location Scouting',
        'Golden Hour Shoots',
        'Professional Gear Provided',
        'HDR Processing',
        'Large Format Printing',
        'Digital & Print Packages'
      ],
      price: 'From $499',
      duration: '4-8 Hours',
      delivery: '10-14 Days',
      color: '#4caf50'
    },
    {
      id: 'commercial',
      title: 'Commercial Photography',
      description: 'Professional images for brands, businesses, and products',
      icon: '🏢',
      features: [
        'Product Photography',
        'Brand Storytelling',
        'Studio & Location Shoots',
        'Model Coordination',
        'Social Media Kit',
        'Commercial License'
      ],
      price: 'From $799',
      duration: 'Custom',
      delivery: '5-7 Days',
      color: '#2196f3'
    },
    {
      id: 'event',
      title: 'Event Photography',
      description: 'Professional coverage for corporate and private events',
      icon: '🎉',
      features: [
        'Candid & Posed Shots',
        'Multiple Photographers',
        'Quick Turnaround',
        'Online Gallery',
        'Digital Delivery',
        'Print Options'
      ],
      price: 'From $599',
      duration: 'Custom',
      delivery: '3-5 Days',
      color: '#ff9800'
    },
    {
      id: 'editorial',
      title: 'Editorial Photography',
      description: 'Creative photography for magazines, blogs, and publications',
      icon: '📰',
      features: [
        'Concept Development',
        'Styling & Art Direction',
        'Model Casting',
        'Set Design',
        'Magazine Quality',
        'Publication Rights'
      ],
      price: 'From $899',
      duration: 'Custom',
      delivery: '7-14 Days',
      color: '#9c27b0'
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
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  // Pricing plans
  const pricingPlans = [
    {
      name: 'Basic',
      price: '$299',
      period: 'per session',
      features: ['2 Hours Shooting', '25 Edited Photos', 'Online Gallery', 'Basic Retouching'],
      popular: false,
      color: 'var(--text-gray)'
    },
    {
      name: 'Professional',
      price: '$599',
      period: 'per session',
      features: ['4 Hours Shooting', '50 Edited Photos', 'Print Release', 'Premium Retouching', '2 Outfit Changes'],
      popular: true,
      color: 'var(--accent-color)'
    },
    {
      name: 'Premium',
      price: '$999',
      period: 'per session',
      features: ['Full Day', '100+ Edited Photos', 'Album Design', 'All Digital Files', 'Priority Editing', 'Location Scouting'],
      popular: false,
      color: 'var(--accent-light)'
    }
  ];
  
  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="services-background">
        <div className="bg-gradient"></div>
        <div className="bg-pattern"></div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-text">
              Our <span className="highlight">Photography</span> Services
            </span>
          </h2>
          <p className="section-subtitle">
            Professional photography packages tailored to your unique needs
          </p>
        </div>
        
        {/* Services Grid */}
        <div className={`services-grid ${isVisible ? 'visible' : ''}`}>
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card ${activeService === service.id ? 'active' : ''} ${hoveredCard === index ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              onClick={() => setActiveService(activeService === service.id ? null : service.id)}
              style={{ 
                animationDelay: `${index * 0.1}s`,
                '--card-color': service.color
              }}
              role="button"
              tabIndex={0}
              aria-expanded={activeService === service.id}
            >
              <div className="card-header">
                <div className="service-icon" style={{ color: service.color }}>
                  {service.icon}
                </div>
                <div className="service-badge" style={{ backgroundColor: service.color }}>
                  {service.price}
                </div>
              </div>
              
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              
              <div className="service-meta">
                <div className="meta-item">
                  <span className="meta-icon">⏱️</span>
                  <span className="meta-text">{service.duration}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-icon">📦</span>
                  <span className="meta-text">{service.delivery}</span>
                </div>
              </div>
              
              {/* Expanded Content */}
              <div className={`service-expanded ${activeService === service.id ? 'expanded' : ''}`}>
                <div className="expanded-content">
                  <h4 className="features-title">What's Included</h4>
                  <ul className="features-list">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="feature-item">
                        <span className="feature-check">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    className="book-service-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{ backgroundColor: service.color }}
                  >
                    <span className="btn-icon">📅</span>
                    Book This Service
                  </button>
                </div>
              </div>
              
              {/* Card Footer */}
              <div className="card-footer">
                <button 
                  className="expand-btn"
                  aria-label={activeService === service.id ? 'Collapse details' : 'Expand details'}
                >
                  {activeService === service.id ? '▲ Less Details' : '▼ More Details'}
                </button>
              </div>
              
              {/* Card Glow Effect */}
              <div className="card-glow" style={{ backgroundColor: service.color }}></div>
            </div>
          ))}
        </div>
        
        {/* Pricing Section */}
        <div className={`pricing-section ${isVisible ? 'visible' : ''}`}>
          <div className="pricing-header">
            <h3 className="pricing-title">Transparent Pricing Plans</h3>
            <p className="pricing-subtitle">
              Choose the perfect package for your photography needs
            </p>
          </div>
          
          <div className="pricing-cards">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index}
                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {plan.popular && (
                  <div className="popular-badge" style={{ backgroundColor: plan.color }}>
                    Most Popular
                  </div>
                )}
                
                <div className="plan-header">
                  <h4 className="plan-name">{plan.name}</h4>
                  <div className="plan-price">
                    <span className="price-amount">{plan.price}</span>
                    <span className="price-period">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="plan-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="plan-feature">
                      <span className="feature-icon">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button 
                  className="select-plan-btn"
                  style={{ 
                    backgroundColor: plan.color,
                    transform: plan.popular ? 'scale(1.05)' : 'none'
                  }}
                  onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                >
                  Select Plan
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* FAQ Section */}
        <div className={`faq-section ${isVisible ? 'visible' : ''}`}>
          <h3 className="faq-title">Frequently Asked Questions</h3>
          
          <div className="faq-grid">
            {[
              {
                q: 'How far in advance should I book?',
                a: 'We recommend booking at least 4-6 weeks in advance for standard sessions and 6-12 months for weddings.'
              },
              {
                q: 'Do you travel for photoshoots?',
                a: 'Yes! We travel worldwide. Travel fees apply for locations beyond 50 miles from our studio.'
              },
              {
                q: 'What is your cancellation policy?',
                a: 'Cancellations made 14+ days before receive full refund. 7-14 days: 50% refund. Less than 7 days: non-refundable.'
              },
              {
                q: 'How long until I receive my photos?',
                a: 'Standard delivery is 7-14 days. Rush editing available for 48-hour delivery (additional fee applies).'
              },
              {
                q: 'Can I request specific editing styles?',
                a: 'Absolutely! We work closely with clients to achieve their desired look and feel.'
              },
              {
                q: 'Do you provide RAW files?',
                a: 'We deliver professionally edited high-resolution JPEGs. RAW files are available for purchase.'
              }
            ].map((faq, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <span className="faq-icon">❓</span>
                  <h4 className="question-text">{faq.q}</h4>
                  <button className="faq-toggle">+</button>
                </div>
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default React.memo(ServicesSection);
