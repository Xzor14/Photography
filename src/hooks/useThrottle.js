import { useRef, useCallback } from 'react';

const useThrottle = (callback, limit) => {
  const lastRun = useRef(Date.now());
  const timeoutRef = useRef(null);
  
  const throttledCallback = useCallback((...args) => {
    const now = Date.now();
    const timeSinceLastRun = now - lastRun.current;
    
    if (timeSinceLastRun >= limit) {
      lastRun.current = now;
      callback(...args);
    } else {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        lastRun.current = Date.now();
        callback(...args);
      }, limit - timeSinceLastRun);
    }
  }, [callback, limit]);
  
  // Cleanup
  const cancel = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);
  
  return [throttledCallback, cancel];
};

export default useThrottle;
