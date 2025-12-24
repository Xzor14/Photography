import React, { useEffect } from 'react';

const ResourcePreloader = () => {
  useEffect(() => {
    // Preload critical resources
    const preloadResources = () => {
      // Fonts
      const fontLink = document.createElement('link');
      fontLink.rel = 'preload';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Segoe+UI:wght@400;500;600;700&display=swap';
      fontLink.as = 'style';
      document.head.appendChild(fontLink);
      
      // Critical images
      const criticalImages = [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?ixlib=rb-1.2.1&auto=format&fit=crop&w-800&q=80'
      ];
      
      criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
      });
    };
    
    // Preconnect to important origins
    const preconnectOrigins = [
      'https://images.unsplash.com',
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com'
    ];
    
    preconnectOrigins.forEach(origin => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = origin;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });
    
    preloadResources();
    
    // Load non-critical resources after page load
    const loadNonCritical = () => {
      // Lazy load Google Fonts
      const fontStyle = document.createElement('link');
      fontStyle.rel = 'stylesheet';
      fontStyle.href = 'https://fonts.googleapis.com/css2?family=Segoe+UI:wght@400;500;600;700&display=swap';
      document.head.appendChild(fontStyle);
      
      // Service Worker registration
      if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
        navigator.serviceWorker.register('/sw.js');
      }
    };
    
    if (document.readyState === 'complete') {
      loadNonCritical();
    } else {
      window.addEventListener('load', loadNonCritical);
    }
    
    return () => {
      window.removeEventListener('load', loadNonCritical);
    };
  }, []);
  
  return null; // This component doesn't render anything
};

export default ResourcePreloader;
