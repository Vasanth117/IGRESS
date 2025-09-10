import React, { useState, useEffect } from 'react';
import './ModernUI.css';

const FloatingActionButton = ({ onClick, icon, tooltip }) => {
  return (
    <div className="fab-container">
      <button className="fab hover-lift animate-pulse" onClick={onClick}>
        <span className="fab-icon">{icon}</span>
      </button>
      <div className="fab-tooltip animate-fade-in-up">{tooltip}</div>
    </div>
  );
};

const GlassCard = ({ children, className = '', delay = 0 }) => {
  return (
    <div 
      className={`glass-card animate-fade-in-up ${className}`}
      style={{animationDelay: `${delay}s`}}
    >
      {children}
    </div>
  );
};

const NeonButton = ({ children, variant = 'primary', onClick, className = '' }) => {
  return (
    <button 
      className={`neon-button neon-${variant} hover-glow ${className}`}
      onClick={onClick}
    >
      <span className="neon-text">{children}</span>
      <div className="neon-glow"></div>
    </button>
  );
};

const ProgressRing = ({ progress, size = 60, strokeWidth = 4, color = '#667eea' }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = `${circumference} ${circumference}`;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="progress-ring">
      <svg width={size} height={size} className="progress-ring-svg">
        <circle
          className="progress-ring-background"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="progress-ring-progress animate-draw-circle"
          stroke={color}
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{
            strokeDasharray,
            strokeDashoffset,
          }}
        />
      </svg>
      <div className="progress-text">{Math.round(progress)}%</div>
    </div>
  );
};

const AnimatedCounter = ({ end, duration = 2000, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [end, duration]);

  return <span className="animated-counter">{count.toLocaleString()}{suffix}</span>;
};

const MorphingShape = ({ shapes = ['circle', 'square', 'triangle'], interval = 3000 }) => {
  const [currentShape, setCurrentShape] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentShape((prev) => (prev + 1) % shapes.length);
    }, interval);

    return () => clearInterval(timer);
  }, [shapes.length, interval]);

  return (
    <div className="morphing-shape">
      <div className={`shape shape-${shapes[currentShape]} animate-morph`}></div>
    </div>
  );
};

const ParallaxContainer = ({ children, speed = 0.5 }) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset * speed);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div 
      className="parallax-container"
      style={{ transform: `translateY(${offset}px)` }}
    >
      {children}
    </div>
  );
};

const HolographicText = ({ children, className = '' }) => {
  return (
    <div className={`holographic-text ${className}`}>
      <span className="holographic-layer layer-1">{children}</span>
      <span className="holographic-layer layer-2">{children}</span>
      <span className="holographic-layer layer-3">{children}</span>
      <span className="holographic-main">{children}</span>
    </div>
  );
};

const LiquidButton = ({ children, onClick, className = '' }) => {
  return (
    <button className={`liquid-button ${className}`} onClick={onClick}>
      <span className="liquid-text">{children}</span>
      <div className="liquid-bg">
        <div className="liquid-wave wave-1"></div>
        <div className="liquid-wave wave-2"></div>
        <div className="liquid-wave wave-3"></div>
      </div>
    </button>
  );
};

const GradientOrb = ({ size = 100, colors = ['#667eea', '#764ba2', '#f093fb'] }) => {
  return (
    <div 
      className="gradient-orb animate-float"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${colors.join(', ')})`
      }}
    >
      <div className="orb-glow"></div>
    </div>
  );
};

const ModernUI = {
  FloatingActionButton,
  GlassCard,
  NeonButton,
  ProgressRing,
  AnimatedCounter,
  MorphingShape,
  ParallaxContainer,
  HolographicText,
  LiquidButton,
  GradientOrb
};

export default ModernUI;
