import React from 'react';
import { assessmentCategories } from '../../data/sampleData';
import './MapControls.css';

const MapControls = ({ selectedCategory, onCategoryChange, onResetView, selectedState }) => {
  const categories = [
    { id: 'all', name: 'All Categories', color: '#6b7280' },
    { id: 'safe', name: 'Safe', color: assessmentCategories.safe.color },
    { id: 'semiCritical', name: 'Semi-Critical', color: assessmentCategories.semiCritical.color },
    { id: 'critical', name: 'Critical', color: assessmentCategories.critical.color },
    { id: 'overExploited', name: 'Over-Exploited', color: assessmentCategories.overExploited.color },
    { id: 'saline', name: 'Saline', color: assessmentCategories.saline.color }
  ];

  return (
    <div className="map-controls">
      <div className="controls-section">
        <h4>Filter by Category</h4>
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-filter ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => onCategoryChange(category.id)}
              style={{
                '--category-color': category.color
              }}
            >
              <span 
                className="filter-indicator"
                style={{ backgroundColor: category.color }}
              ></span>
              {category.name}
            </button>
          ))}
        </div>
      </div>
      
      <div className="controls-section">
        <h4>Map Navigation</h4>
        <div className="nav-controls">
          <button 
            className="control-button reset"
            onClick={onResetView}
          >
            🌍 Reset to India View
          </button>
          {selectedState && (
            <div className="current-view">
              <span>📍 Viewing: {selectedState.name}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapControls;
