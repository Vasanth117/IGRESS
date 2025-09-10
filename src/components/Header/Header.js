import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past 100px
        setIsVisible(false);
      } else {
        // Scrolling up or at top
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlHeader);
    return () => window.removeEventListener('scroll', controlHeader);
  }, [lastScrollY]);

  return (
    <header className={`header ${isVisible ? 'header-visible' : 'header-hidden'}`}>
      <div className="header-top">
        <div className="container">
          <div className="gov-info">
            <span>Government of India</span>
            <span className="separator">|</span>
            <span>Ministry of Jal Shakti</span>
            <span className="separator">|</span>
            <span>Central Ground Water Board</span>
          </div>
        </div>
      </div>
      
      <div className="header-main">
        <div className="container">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo animate-fade-in-left">
                <div className="emblem animate-float">🏛️</div>
                <div className="logo-text">
                  <h1 className="animate-fade-in-up">INGRES</h1>
                  <p className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>Integrated Groundwater Resource Estimation System</p>
                </div>
              </div>
              <div className="collaboration animate-fade-in-right">
                <span>A collaboration between</span>
                <strong className="animate-glow">CGWB & IIT Hyderabad</strong>
              </div>
            </div>
            <div className="partner-info">
              <p>Developed in collaboration with</p>
              <p><strong>IIT Hyderabad</strong></p>
              <p className="vassar">Powered by Vassar Labs</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="header-nav">
        <div className="container">
          <nav className="main-nav">
            <div className="nav-left">
              <span className="methodology">GEC-2015 Methodology</span>
            </div>
            <div className="nav-right">
              <span className="last-updated">Last Updated: 2024-25</span>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
