import React, { useEffect, useState } from 'react';

const PerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    fps: 0,
    memory: null,
    paintTime: 0
  });
  
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;
    
    let frameCount = 0;
    let lastTime = performance.now();
    let animationFrameId;
    
    const measureFPS = () => {
      const currentTime = performance.now();
      frameCount++;
      
      if (currentTime - lastTime >= 1000) {
        setMetrics(prev => ({
          ...prev,
          fps: Math.round((frameCount * 1000) / (currentTime - lastTime))
        }));
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationFrameId = requestAnimationFrame(measureFPS);
    };
    
    // Memory usage (hanya di Chrome)
    const measureMemory = () => {
      if ('memory' in performance) {
        setMetrics(prev => ({
          ...prev,
          memory: {
            usedJSHeapSize: Math.round(performance.memory.usedJSHeapSize / 1024 / 1024),
            totalJSHeapSize: Math.round(performance.memory.totalJSHeapSize / 1024 / 1024)
          }
        }));
      }
    };
    
    measureFPS();
    const memoryInterval = setInterval(measureMemory, 5000);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(memoryInterval);
    };
  }, []);
  
  if (process.env.NODE_ENV !== 'development') return null;
  
  return (
    <div className="performance-monitor">
      <div className="metric">
        <span className="label">FPS:</span>
        <span className={`value ${metrics.fps < 30 ? 'warning' : metrics.fps < 50 ? 'okay' : 'good'}`}>
          {metrics.fps}
        </span>
      </div>
      
      {metrics.memory && (
        <div className="metric">
          <span className="label">Memory:</span>
          <span className="value">
            {metrics.memory.usedJSHeapSize}MB / {metrics.memory.totalJSHeapSize}MB
          </span>
        </div>
      )}
      
      <button 
        className="perf-btn"
        onClick={() => {
          if (window.gc) window.gc();
        }}
        title="Trigger garbage collection (Chrome only)"
      >
        🧹 GC
      </button>
    </div>
  );
};

export default PerformanceMonitor;
