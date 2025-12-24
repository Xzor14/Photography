import React, { useState, useEffect, useCallback, useMemo } from 'react';
import ImageOptimizer from './ImageOptimizer';
import './GallerySection.css';

// Preload critical images
const preloadImages = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80'
];

function GallerySection() {
  const galleryImages = useMemo(() => [
    { 
      id: 1, 
      category: 'portrait', 
      title: 'Portrait Series',
      description: 'Capturing the essence of personality',
      src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1',
      width: 400,
      height: 600
    },
    { 
      id: 2, 
      category: 'nature', 
      title: 'Nature Wonders',
      description: 'The beauty of wilderness',
      src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-1.2.1',
      width: 600,
      height: 400
    },
    // ... lebih banyak gambar
  ], []);
  
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [visibleCount, setVisibleCount] = useState(8); // Virtual scrolling
  
  const categories = useMemo(() => [
    { id: 'all', label: 'All', icon: '🖼️' },
    { id: 'portrait', label: 'Portrait', icon: '👤' },
    { id: 'nature', label: 'Nature', icon: '🌿' },
    { id: 'urban', label: 'Urban', icon: '🏙️' },
    { id: 'wedding', label: 'Wedding', icon: '💍' }
  ], []);
  
  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return galleryImages;
    return galleryImages.filter(item => item.category === activeFilter);
  }, [activeFilter, galleryImages]);
  
  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, visibleCount);
  }, [filteredItems, visibleCount]);
  
  // Preload critical images
  useEffect(() => {
    preloadImages.forEach(src => {
      const img = new Image();
      img.src = src;
    });
  }, []);
  
  // Intersection Observer untuk infinite scroll
  useEffect(() => {
    if (visibleCount >= filteredItems.length) return;
    
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisibleCount(prev => Math.min(prev + 4, filteredItems.length));
      }
    }, { threshold: 0.5 });
    
    const sentinel = document.getElementById('load-more-sentinel');
    if (sentinel) observer.observe(sentinel);
    
    return () => observer.disconnect();
  }, [filteredItems.length, visibleCount]);
  
  const openLightbox = useCallback((index) => {
    setActiveImage(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);
  
  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  }, []);
  
  const navigateImage = useCallback((direction) => {
    setActiveImage(prev => (prev + direction + filteredItems.length) % filteredItems.length);
  }, [filteredItems.length]);
  
  // Memoized event handlers
  const handleKeyDown = useCallback((e) => {
    if (!lightboxOpen) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateImage(-1);
    if (e.key === 'ArrowRight') navigateImage(1);
  }, [lightboxOpen, closeLightbox, navigateImage]);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
  
  // Render optimization: skip re-render jika tidak perlu
  const shouldRenderLightbox = lightboxOpen && filteredItems[activeImage];
  
  return (
    <section id="gallery" className="gallery">
      <div className="gallery-light-effect"></div>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-underline">Visual Portfolio</span>
          </h2>
          <p className="section-subtitle">Optimized gallery with lazy loading</p>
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
          {visibleItems.map((item, index) => (
            <div 
              key={`${item.id}-${index}`} 
              className={`gallery-item ${item.category}`}
              onClick={() => openLightbox(index)}
            >
              <ImageOptimizer
                src={item.src}
                alt={item.title}
                width={item.width}
                height={item.height}
                className="gallery-item-inner"
                lazy={true}
              />
              <div className="gallery-overlay">
                <h4>{item.title}</h4>
                <p>Click to view</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Sentinel untuk infinite scroll */}
        {visibleCount < filteredItems.length && (
          <div id="load-more-sentinel" className="load-more-sentinel">
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
      </div>
      
      {shouldRenderLightbox && (
        <LightboxModal
          image={filteredItems[activeImage]}
          index={activeImage}
          total={filteredItems.length}
          onClose={closeLightbox}
          onNavigate={navigateImage}
        />
      )}
    </section>
  );
}

// Lightbox sebagai separate component untuk optimization
const LightboxModal = React.memo(({ image, index, total, onClose, onNavigate }) => {
  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-container">
        <button className="lightbox-close" onClick={onClose}>✕</button>
        <button className="lightbox-nav prev" onClick={(e) => { e.stopPropagation(); onNavigate(-1); }}>‹</button>
        <button className="lightbox-nav next" onClick={(e) => { e.stopPropagation(); onNavigate(1); }}>›</button>
        
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <ImageOptimizer
            src={image.src}
            alt={image.title}
            className="lightbox-image"
            lazy={false}
          />
          <div className="lightbox-info">
            <h3>{image.title}</h3>
            <p>{image.description}</p>
            <div className="image-counter">{index + 1} / {total}</div>
          </div>
        </div>
      </div>
    </div>
  );
});

LightboxModal.displayName = 'LightboxModal';

export default GallerySection;
