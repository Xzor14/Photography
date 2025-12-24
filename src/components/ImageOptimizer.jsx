import React, { useState, useEffect } from 'react';
import './ImageOptimizer.css';

const ImageOptimizer = ({ 
  src, 
  alt, 
  width, 
  height, 
  className, 
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMxYTFhMjQiLz48L3N2Zz4=',
  lazy = true 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  
  const handleLoad = () => {
    setIsLoaded(true);
  };
  
  const handleError = () => {
    setIsError(true);
  };
  
  // Generate WebP URL jika browser support
  const getOptimizedSrc = () => {
    if (!src) return '';
    
    // Cek jika sudah WebP
    if (src.includes('.webp')) return src;
    
    // Tambahkan parameter optimasi untuk Unsplash
    if (src.includes('unsplash.com')) {
      const baseUrl = src.split('?')[0];
      const params = new URLSearchParams();
      params.append('auto', 'format');
      params.append('fit', 'crop');
      params.append('w', width || '800');
      params.append('q', '80');
      
      // Coba WebP dulu
      if (typeof window !== 'undefined' && 'chrome' in window) {
        params.append('fm', 'webp');
      }
      
      return `${baseUrl}?${params.toString()}`;
    }
    
    return src;
  };
  
  const optimizedSrc = getOptimizedSrc();
  
  return (
    <div className={`image-container ${className || ''}`}>
      {!isLoaded && !isError && (
        <div 
          className="image-placeholder"
          style={{ 
            width: width || '100%', 
            height: height || 'auto',
            backgroundImage: `url(${placeholder})`
          }}
        />
      )}
      
      <img
        src={lazy ? placeholder : optimizedSrc}
        data-src={lazy ? optimizedSrc : undefined}
        alt={alt || ''}
        className={`optimized-image ${isLoaded ? 'loaded' : ''} ${isError ? 'error' : ''}`}
        loading={lazy ? "lazy" : "eager"}
        width={width}
        height={height}
        onLoad={handleLoad}
        onError={handleError}
        decoding="async"
      />
      
      {isError && (
        <div className="image-fallback">
          <span>📷</span>
          <p>Unable to load image</p>
        </div>
      )}
    </div>
  );
};

export default ImageOptimizer;
