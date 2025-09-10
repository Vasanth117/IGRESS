import React from 'react';
import { assessmentCategories } from '../../data/sampleData';
import './AssessmentSummary.css';

const AssessmentSummary = () => {
  const categories = Object.values(assessmentCategories);
  const totalUnits = categories.reduce((sum, category) => sum + category.count, 0);

  return (
    <div className="assessment-summary">
      <div className="summary-header">
        <h2>Assessment Categories</h2>
        <div className="total-summary">
          <span className="total-label">Total Assessment Units</span>
          <span className="total-count">{totalUnits.toLocaleString()}</span>
        </div>
      </div>

      <div className="categories-grid">
        {categories.map((category, index) => {
          const percentage = totalUnits > 0 ? ((category.count / totalUnits) * 100).toFixed(1) : 0;
          return (
            <div key={index} className="category-card">
              <div className="category-indicator">
                <div 
                  className="category-dot"
                  style={{ backgroundColor: category.color }}
                ></div>
              </div>
              
              <div className="category-info">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-criteria">{category.criteria}</p>
                
                <div className="category-stats">
                  <div className="stat-row">
                    <span className="stat-count">{category.count.toLocaleString()}</span>
                    <span className="stat-label">units</span>
                  </div>
                  
                  <div className="percentage-bar">
                    <div className="percentage-label">{percentage}%</div>
                    <div className="bar-container">
                      <div 
                        className="bar-fill"
                        style={{ 
                          width: `${percentage}%`,
                          backgroundColor: category.color
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="summary-footer">
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">SoE</span>
            <span className="info-desc">Stage of Extraction (%)</span>
          </div>
          <div className="info-item">
            <span className="info-label">BCM</span>
            <span className="info-desc">Billion Cubic Meters</span>
          </div>
          <div className="info-item">
            <span className="info-label">Assessment</span>
            <span className="info-desc">Based on 2024-25 data</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentSummary;
