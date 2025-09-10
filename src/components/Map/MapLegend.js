import React from 'react';
import { assessmentCategories } from '../../data/sampleData';
import './MapLegend.css';

const MapLegend = () => {
  const categories = Object.values(assessmentCategories);

  return (
    <div className="map-legend">
      <div className="legend-header">
        <h3>Map Legend</h3>
      </div>
      
      <div className="color-legend">
        {categories.map((category, index) => (
          <div key={index} className="color-item">
            <div 
              className="color-dot"
              style={{ backgroundColor: category.color }}
            ></div>
            <span className="color-label">{category.name}</span>
          </div>
        ))}
      </div>
      
      <div className="legend-info">
        <h4>Map Information</h4>
        <ul>
          <li>Circle size represents number of assessment units</li>
          <li>Click on circles for detailed state information</li>
          <li>Use layer controls to switch map views</li>
          <li>SoE = Stage of Extraction (%)</li>
        </ul>
      </div>
    </div>
  );
};

export default MapLegend;
