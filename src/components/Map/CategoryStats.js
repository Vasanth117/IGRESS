import React from 'react';
import { assessmentCategories } from '../../data/sampleData';
import './CategoryStats.css';

const CategoryStats = ({ selectedCategory, onCategorySelect }) => {
  const categories = Object.entries(assessmentCategories);
  const totalUnits = Object.values(assessmentCategories).reduce((sum, cat) => sum + cat.count, 0);

  return (
    <div className="category-stats">
      <div className="stats-header">
        <h3>Assessment Categories</h3>
        <div className="total-indicator">
          <span className="total-number">{totalUnits.toLocaleString()}</span>
          <span className="total-text">Total Assessment Units</span>
        </div>
      </div>

      <div className="stats-grid">
        {categories.map(([key, category]) => {
          const percentage = ((category.count / totalUnits) * 100).toFixed(1);
          const isSelected = selectedCategory === key;
          
          return (
            <div 
              key={key}
              className={`stat-card ${isSelected ? 'selected' : ''}`}
              onClick={() => onCategorySelect(isSelected ? 'all' : key)}
              style={{ '--category-color': category.color }}
            >
              <div className="stat-indicator">
                <div 
                  className="stat-dot"
                  style={{ backgroundColor: category.color }}
                ></div>
                <span className="stat-percentage">{percentage}%</span>
              </div>
              
              <div className="stat-content">
                <h4 className="stat-name">{category.name}</h4>
                <p className="stat-criteria">{category.criteria}</p>
                <div className="stat-count">
                  <span className="count-number">{category.count.toLocaleString()}</span>
                  <span className="count-label">units</span>
                </div>
              </div>
              
              <div className="stat-bar">
                <div 
                  className="stat-bar-fill"
                  style={{ 
                    width: `${percentage}%`,
                    backgroundColor: category.color 
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="stats-footer">
        <div className="legend-note">
          <span className="note-icon">ℹ️</span>
          <span className="note-text">Click on categories to filter map data</span>
        </div>
      </div>
    </div>
  );
};

export default CategoryStats;
