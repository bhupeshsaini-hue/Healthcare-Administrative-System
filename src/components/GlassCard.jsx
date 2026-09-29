import React, { useEffect, useRef, useState } from 'react';

const GlassCard = ({ children, className = '', animate = false, delay = 0, style = {} }) => {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(!animate);

  useEffect(() => {
    if (!animate) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [animate]);

  const animationStyle = animate ? {
    transitionDelay: `${delay}s`,
  } : {};

  return (
    <div 
      ref={cardRef} 
      className={`glass-card ${animate ? 'animate-on-scroll' : ''} ${isVisible ? 'visible' : ''} ${className}`}
      style={{ ...animationStyle, ...style }}
    >
      {children}
    </div>
  );
};

export default GlassCard;
