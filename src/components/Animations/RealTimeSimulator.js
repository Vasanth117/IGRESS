import React, { useState, useEffect, useCallback } from 'react';
import { stateData } from '../../data/sampleData';
import './RealTimeSimulator.css';

const RealTimeSimulator = ({ onDataUpdate = null }) => {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationSpeed, setSimulationSpeed] = useState(1000);
  const [currentData, setCurrentData] = useState(stateData);
  const [simulationTime, setSimulationTime] = useState(new Date());
  const [dataPoints, setDataPoints] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState('extraction');

  const generateRandomVariation = useCallback((baseValue, variationPercent = 5) => {
    const variation = (Math.random() - 0.5) * 2 * (variationPercent / 100);
    return Math.max(0, baseValue * (1 + variation));
  }, []);

  const simulateDataUpdate = useCallback(() => {
    const updatedData = currentData.map(state => ({
      ...state,
      rainfall: generateRandomVariation(state.rainfall, 10),
      recharge: generateRandomVariation(state.recharge, 8),
      extraction: generateRandomVariation(state.extraction, 6),
      lastUpdated: new Date().toISOString()
    }));

    setCurrentData(updatedData);
    setSimulationTime(new Date());
    
    // Add data point for trending
    const totalExtraction = updatedData.reduce((sum, state) => sum + state.extraction, 0);
    const totalRecharge = updatedData.reduce((sum, state) => sum + state.recharge, 0);
    const avgRainfall = updatedData.reduce((sum, state) => sum + state.rainfall, 0) / updatedData.length;
    
    setDataPoints(prev => {
      const newPoint = {
        time: new Date().toLocaleTimeString(),
        extraction: totalExtraction,
        recharge: totalRecharge,
        rainfall: avgRainfall,
        timestamp: Date.now()
      };
      
      // Keep only last 20 data points
      const updated = [...prev, newPoint].slice(-20);
      return updated;
    });

    if (onDataUpdate) {
      onDataUpdate(updatedData);
    }
  }, [currentData, generateRandomVariation, onDataUpdate]);

  useEffect(() => {
    let interval;
    if (isSimulating) {
      interval = setInterval(simulateDataUpdate, simulationSpeed);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isSimulating, simulationSpeed, simulateDataUpdate]);

  const toggleSimulation = () => {
    setIsSimulating(!isSimulating);
  };

  const resetSimulation = () => {
    setIsSimulating(false);
    setCurrentData(stateData);
    setDataPoints([]);
    setSimulationTime(new Date());
    if (onDataUpdate) {
      onDataUpdate(stateData);
    }
  };

  const getStatusColor = () => {
    if (isSimulating) return '#10b981';
    return '#64748b';
  };

  const getMetricValue = (point) => {
    switch (selectedMetric) {
      case 'extraction': return point.extraction.toFixed(2);
      case 'recharge': return point.recharge.toFixed(2);
      case 'rainfall': return point.rainfall.toFixed(0);
      default: return point.extraction.toFixed(2);
    }
  };

  const getMetricUnit = () => {
    switch (selectedMetric) {
      case 'extraction': return 'BCM';
      case 'recharge': return 'BCM';
      case 'rainfall': return 'mm';
      default: return 'BCM';
    }
  };

  return (
    <div className="real-time-simulator animate-fade-in-up">
      <div className="simulator-header">
        <div className="status-indicator">
          <div 
            className={`status-dot ${isSimulating ? 'active animate-pulse' : ''}`}
            style={{ backgroundColor: getStatusColor() }}
          ></div>
          <span className="status-text">
            {isSimulating ? 'Live Simulation' : 'Simulation Stopped'}
          </span>
        </div>
        
        <div className="simulation-time animate-fade-in-right">
          <span className="time-label">Last Update:</span>
          <span className="time-value">{simulationTime.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="simulator-controls animate-fade-in-up" style={{animationDelay: '0.2s'}}>
        <div className="control-group">
          <button
            onClick={toggleSimulation}
            className={`control-button primary hover-lift ${isSimulating ? 'active' : ''}`}
          >
            <span className="button-icon">
              {isSimulating ? '⏸️' : '▶️'}
            </span>
            {isSimulating ? 'Pause' : 'Start'} Simulation
          </button>
          
          <button
            onClick={resetSimulation}
            className="control-button secondary hover-lift"
          >
            <span className="button-icon">🔄</span>
            Reset
          </button>
        </div>

        <div className="speed-control">
          <label htmlFor="speed">Update Speed:</label>
          <select
            id="speed"
            value={simulationSpeed}
            onChange={(e) => setSimulationSpeed(parseInt(e.target.value))}
            className="speed-select hover-glow"
          >
            <option value={500}>Fast (0.5s)</option>
            <option value={1000}>Normal (1s)</option>
            <option value={2000}>Slow (2s)</option>
            <option value={5000}>Very Slow (5s)</option>
          </select>
        </div>

        <div className="metric-selector">
          <label htmlFor="metric">Display Metric:</label>
          <select
            id="metric"
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="metric-select hover-glow"
          >
            <option value="extraction">Extraction</option>
            <option value="recharge">Recharge</option>
            <option value="rainfall">Rainfall</option>
          </select>
        </div>
      </div>

      {dataPoints.length > 0 && (
        <div className="live-chart animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <h4>Live Data Trend - {selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)}</h4>
          <div className="chart-container">
            <svg viewBox="0 0 400 100" className="trend-chart">
              <defs>
                <linearGradient id="trendGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#667eea" stopOpacity="0.8"/>
                  <stop offset="100%" stopColor="#667eea" stopOpacity="0.1"/>
                </linearGradient>
              </defs>
              
              {dataPoints.length > 1 && (
                <>
                  {/* Trend line */}
                  <polyline
                    fill="none"
                    stroke="#667eea"
                    strokeWidth="2"
                    points={dataPoints.map((point, index) => {
                      const x = (index / (dataPoints.length - 1)) * 380 + 10;
                      const maxValue = Math.max(...dataPoints.map(p => getMetricValue(p)));
                      const minValue = Math.min(...dataPoints.map(p => getMetricValue(p)));
                      const range = maxValue - minValue || 1;
                      const y = 80 - ((getMetricValue(point) - minValue) / range) * 60;
                      return `${x},${y}`;
                    }).join(' ')}
                    className="animate-draw-line"
                  />
                  
                  {/* Area fill */}
                  <polygon
                    fill="url(#trendGradient)"
                    points={`10,80 ${dataPoints.map((point, index) => {
                      const x = (index / (dataPoints.length - 1)) * 380 + 10;
                      const maxValue = Math.max(...dataPoints.map(p => getMetricValue(p)));
                      const minValue = Math.min(...dataPoints.map(p => getMetricValue(p)));
                      const range = maxValue - minValue || 1;
                      const y = 80 - ((getMetricValue(point) - minValue) / range) * 60;
                      return `${x},${y}`;
                    }).join(' ')} 390,80`}
                    className="animate-fill-area"
                  />
                  
                  {/* Data points */}
                  {dataPoints.map((point, index) => {
                    const x = (index / (dataPoints.length - 1)) * 380 + 10;
                    const maxValue = Math.max(...dataPoints.map(p => getMetricValue(p)));
                    const minValue = Math.min(...dataPoints.map(p => getMetricValue(p)));
                    const range = maxValue - minValue || 1;
                    const y = 80 - ((getMetricValue(point) - minValue) / range) * 60;
                    
                    return (
                      <circle
                        key={index}
                        cx={x}
                        cy={y}
                        r="3"
                        fill="#667eea"
                        className="data-point animate-bounce-in"
                        style={{animationDelay: `${index * 0.1}s`}}
                      />
                    );
                  })}
                </>
              )}
            </svg>
            
            <div className="chart-info">
              <div className="current-value animate-pulse">
                <span className="value">
                  {dataPoints.length > 0 ? getMetricValue(dataPoints[dataPoints.length - 1]) : '0'}
                </span>
                <span className="unit">{getMetricUnit()}</span>
              </div>
              <div className="trend-indicator">
                {dataPoints.length > 1 && (
                  <span className={`trend ${
                    getMetricValue(dataPoints[dataPoints.length - 1]) > 
                    getMetricValue(dataPoints[dataPoints.length - 2]) ? 'up' : 'down'
                  }`}>
                    {getMetricValue(dataPoints[dataPoints.length - 1]) > 
                     getMetricValue(dataPoints[dataPoints.length - 2]) ? '↗️' : '↘️'}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="simulation-stats animate-fade-in-up" style={{animationDelay: '0.6s'}}>
        <div className="stats-grid">
          <div className="stat-item hover-scale">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-value">{dataPoints.length}</div>
              <div className="stat-label">Data Points</div>
            </div>
          </div>
          
          <div className="stat-item hover-scale">
            <div className="stat-icon">⏱️</div>
            <div className="stat-content">
              <div className="stat-value">{simulationSpeed / 1000}s</div>
              <div className="stat-label">Update Rate</div>
            </div>
          </div>
          
          <div className="stat-item hover-scale">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-value">{currentData.length}</div>
              <div className="stat-label">Active States</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealTimeSimulator;
