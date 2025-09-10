import React from 'react';
import { nationalStats } from '../../data/sampleData';
import './StatsDashboard.css';

const StatsDashboard = ({ selectedYear }) => {
  const stats = nationalStats[selectedYear];

  return (
    <div className="stats-dashboard">
      <div className="container">
        <div className="stats-header">
          <h2>National Statistics - {selectedYear}</h2>
          <p>Comprehensive groundwater resource assessment data</p>
        </div>
        
        <div className="stats-grid">
          <div className="stat-card primary hover-lift animate-fade-in-up" style={{animationDelay: '0s'}}>
            <div className="stat-icon animate-pulse">🏛️</div>
            <div className="stat-content">
              <h3 className="animate-bounce-in" style={{animationDelay: '0.2s'}}>{stats.totalAssessmentUnits.toLocaleString()}</h3>
              <p>Total Assessment Units</p>
            </div>
          </div>
          
          <div className="stat-card hover-lift animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            <div className="stat-icon animate-pulse">💧</div>
            <div className="stat-content">
              <h3 className="animate-bounce-in" style={{animationDelay: '0.3s'}}>{stats.annualExtractableResources} BCM</h3>
              <p>Annual Extractable Resources</p>
            </div>
          </div>
          
          <div className="stat-card hover-lift animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <div className="stat-icon animate-pulse">📊</div>
            <div className="stat-content">
              <h3 className="animate-bounce-in" style={{animationDelay: '0.4s'}}>{stats.currentAnnualExtraction} BCM</h3>
              <p>Current Annual Extraction</p>
            </div>
          </div>
          
          <div className="stat-card hover-lift animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <div className="stat-icon animate-pulse">🌧️</div>
            <div className="stat-content">
              <h3 className="animate-bounce-in" style={{animationDelay: '0.5s'}}>{stats.averageRainfall.toLocaleString()} mm</h3>
              <p>Average Rainfall</p>
            </div>
          </div>
          
          <div className="stat-card hover-lift animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <div className="stat-icon animate-pulse">🔄</div>
            <div className="stat-content">
              <h3 className="animate-bounce-in" style={{animationDelay: '0.6s'}}>{stats.groundWaterRecharge} BCM</h3>
              <p>Ground Water Recharge</p>
            </div>
          </div>
          
          <div className="stat-card hover-lift animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <div className="stat-icon animate-pulse">🌊</div>
            <div className="stat-content">
              <h3 className="animate-bounce-in" style={{animationDelay: '0.7s'}}>{stats.naturalDischarges} BCM</h3>
              <p>Natural Discharges</p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default StatsDashboard;
