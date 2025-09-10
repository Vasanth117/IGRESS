import React, { useState, useEffect } from 'react';
import { CircleMarker, Popup } from 'react-leaflet';
import './AnimatedMapMarker.css';

const AnimatedMapMarker = ({ 
  state, 
  coordinates, 
  radius, 
  fillColor, 
  onClick, 
  isSelected = false,
  animationDelay = 0 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, animationDelay);

    return () => clearTimeout(timer);
  }, [animationDelay]);

  useEffect(() => {
    if (isSelected) {
      setIsPulsing(true);
      const pulseTimer = setTimeout(() => setIsPulsing(false), 2000);
      return () => clearTimeout(pulseTimer);
    }
  }, [isSelected]);

  const markerClass = `animated-marker ${isVisible ? 'visible' : ''} ${isPulsing ? 'pulsing' : ''} ${isSelected ? 'selected' : ''}`;

  return (
    <CircleMarker
      center={coordinates}
      radius={radius}
      fillColor={fillColor}
      color="#ffffff"
      weight={2}
      opacity={1}
      fillOpacity={0.8}
      className={markerClass}
      eventHandlers={{
        click: onClick,
        mouseover: (e) => {
          e.target.setStyle({
            fillOpacity: 1,
            weight: 3,
            radius: radius * 1.2
          });
        },
        mouseout: (e) => {
          e.target.setStyle({
            fillOpacity: 0.8,
            weight: 2,
            radius: radius
          });
        }
      }}
    >
      <Popup className="animated-popup">
        <div className="state-popup animate-fade-in-up">
          <div className="popup-header">
            <h3 className="animate-bounce-in">{state.name}</h3>
            <div className="state-flag">🏛️</div>
          </div>
          
          <div className="popup-stats animate-fade-in-left" style={{animationDelay: '0.2s'}}>
            <div className="stat-row">
              <span className="stat-label">Assessment Units:</span>
              <span className="stat-value">{state.assessmentUnits}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Rainfall:</span>
              <span className="stat-value">{state.rainfall} mm</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Recharge:</span>
              <span className="stat-value">{state.recharge} BCM</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Extraction:</span>
              <span className="stat-value">{state.extraction} BCM</span>
            </div>
          </div>

          <div className="category-distribution animate-fade-in-right" style={{animationDelay: '0.4s'}}>
            <h4>Category Distribution</h4>
            <div className="category-bars">
              <div className="category-bar">
                <span className="category-name">Safe</span>
                <div className="bar-container">
                  <div 
                    className="bar-fill safe animate-expand-width"
                    style={{ 
                      width: `${(state.categories.safe / state.assessmentUnits) * 100}%`,
                      animationDelay: '0.6s'
                    }}
                  ></div>
                </div>
                <span className="category-count">{state.categories.safe}</span>
              </div>
              
              <div className="category-bar">
                <span className="category-name">Semi-Critical</span>
                <div className="bar-container">
                  <div 
                    className="bar-fill semi-critical animate-expand-width"
                    style={{ 
                      width: `${(state.categories.semiCritical / state.assessmentUnits) * 100}%`,
                      animationDelay: '0.7s'
                    }}
                  ></div>
                </div>
                <span className="category-count">{state.categories.semiCritical}</span>
              </div>
              
              <div className="category-bar">
                <span className="category-name">Critical</span>
                <div className="bar-container">
                  <div 
                    className="bar-fill critical animate-expand-width"
                    style={{ 
                      width: `${(state.categories.critical / state.assessmentUnits) * 100}%`,
                      animationDelay: '0.8s'
                    }}
                  ></div>
                </div>
                <span className="category-count">{state.categories.critical}</span>
              </div>
              
              <div className="category-bar">
                <span className="category-name">Over-Exploited</span>
                <div className="bar-container">
                  <div 
                    className="bar-fill over-exploited animate-expand-width"
                    style={{ 
                      width: `${(state.categories.overExploited / state.assessmentUnits) * 100}%`,
                      animationDelay: '0.9s'
                    }}
                  ></div>
                </div>
                <span className="category-count">{state.categories.overExploited}</span>
              </div>
            </div>
          </div>
        </div>
      </Popup>
    </CircleMarker>
  );
};

export default AnimatedMapMarker;
