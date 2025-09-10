import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { stateData, nationalStats, assessmentCategories } from '../../data/sampleData';
import AnimatedChart from '../Animations/AnimatedChart';
import LoadingSpinner from '../Animations/LoadingSpinner';
import './AnalysisView.css';

const AnalysisView = ({ selectedYear }) => {
  const [selectedAnalysis, setSelectedAnalysis] = useState('overview');

  const analysisTypes = [
    { id: 'overview', name: 'Overview Analysis', icon: '📊' },
    { id: 'trends', name: 'Trend Analysis', icon: '📈' },
    { id: 'comparison', name: 'State Comparison', icon: '⚖️' },
    { id: 'categories', name: 'Category Analysis', icon: '🎯' }
  ];

  // Prepare data for charts
  const stateComparisonData = stateData.map(state => ({
    name: state.name.length > 10 ? state.id : state.name,
    extraction: state.extraction,
    recharge: state.recharge,
    resources: state.resources,
    extractionPercent: ((state.extraction / state.resources) * 100).toFixed(1)
  }));

  const categoryData = Object.entries(assessmentCategories).map(([key, category]) => ({
    name: category.name,
    value: category.count,
    color: category.color
  }));

  const trendData = [
    {
      year: '2020-21',
      extraction: nationalStats['2020-21'].totalGroundWaterExtraction,
      recharge: nationalStats['2020-21'].groundWaterRecharge,
      resources: nationalStats['2020-21'].annualExtractableResources
    },
    {
      year: '2024-25',
      extraction: nationalStats['2024-25'].totalGroundWaterExtraction,
      recharge: nationalStats['2024-25'].groundWaterRecharge,
      resources: nationalStats['2024-25'].annualExtractableResources
    }
  ];

  const rainfallExtractionData = stateData.map(state => ({
    name: state.name.length > 10 ? state.id : state.name,
    rainfall: state.rainfall,
    extraction: state.extraction,
    extractionPercent: ((state.extraction / state.resources) * 100)
  }));

  const renderOverviewAnalysis = () => (
    <div className="analysis-content">
      <div className="chart-grid">
        <div className="chart-container">
          <h3>State-wise Extraction vs Resources</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={stateComparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="extraction" fill="#ef4444" name="Extraction (BCM)" />
              <Bar dataKey="resources" fill="#22c55e" name="Resources (BCM)" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Assessment Categories Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="insights-panel">
        <h3>Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <h4>🚨 Critical States</h4>
            <p>States with extraction &gt; 90% of resources require immediate attention</p>
            <ul>
              {stateData.filter(state => (state.extraction / state.resources) > 0.9).map(state => (
                <li key={state.id}>{state.name} ({((state.extraction / state.resources) * 100).toFixed(1)}%)</li>
              ))}
            </ul>
          </div>
          
          <div className="insight-card">
            <h4>💧 Water Stress Analysis</h4>
            <p>Correlation between rainfall and groundwater extraction</p>
            <ul>
              <li>Low rainfall states show higher dependency on groundwater</li>
              <li>Rajasthan: {stateData.find(s => s.id === 'RJ')?.rainfall}mm rainfall, high extraction stress</li>
              <li>Punjab: Intensive agriculture leading to over-extraction</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTrendAnalysis = () => (
    <div className="analysis-content">
      <div className="chart-container full-width">
        <h3>National Groundwater Trends (2020-21 to 2024-25)</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="extraction" stroke="#ef4444" strokeWidth={3} name="Extraction (BCM)" />
            <Line type="monotone" dataKey="recharge" stroke="#22c55e" strokeWidth={3} name="Recharge (BCM)" />
            <Line type="monotone" dataKey="resources" stroke="#3b82f6" strokeWidth={3} name="Resources (BCM)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="trend-summary">
        <h3>Trend Summary</h3>
        <div className="trend-cards">
          <div className="trend-card positive">
            <h4>📈 Positive Trends</h4>
            <ul>
              <li>Groundwater recharge increased by {(nationalStats['2024-25'].groundWaterRecharge - nationalStats['2020-21'].groundWaterRecharge).toFixed(2)} BCM</li>
              <li>Total extractable resources grew by {(nationalStats['2024-25'].annualExtractableResources - nationalStats['2020-21'].annualExtractableResources).toFixed(2)} BCM</li>
              <li>Assessment units increased from {nationalStats['2020-21'].totalAssessmentUnits} to {nationalStats['2024-25'].totalAssessmentUnits}</li>
            </ul>
          </div>
          
          <div className="trend-card negative">
            <h4>⚠️ Areas of Concern</h4>
            <ul>
              <li>Extraction increased by {(nationalStats['2024-25'].totalGroundWaterExtraction - nationalStats['2020-21'].totalGroundWaterExtraction).toFixed(2)} BCM</li>
              <li>Over-exploited units: {assessmentCategories.overExploited.count} units</li>
              <li>Critical + Over-exploited: {assessmentCategories.critical.count + assessmentCategories.overExploited.count} units</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStateComparison = () => (
    <div className="analysis-content">
      <div className="chart-container full-width">
        <h3>Rainfall vs Groundwater Extraction Analysis</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={rainfallExtractionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Area yAxisId="left" type="monotone" dataKey="rainfall" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Rainfall (mm)" />
            <Bar yAxisId="right" dataKey="extractionPercent" fill="#ef4444" name="Extraction %" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="comparison-table">
        <h3>State Performance Matrix</h3>
        <div className="table-container">
          <table className="performance-table">
            <thead>
              <tr>
                <th>State</th>
                <th>Sustainability Score</th>
                <th>Risk Level</th>
                <th>Recommendations</th>
              </tr>
            </thead>
            <tbody>
              {stateData.map(state => {
                const extractionPercent = (state.extraction / state.resources) * 100;
                const sustainabilityScore = Math.max(0, 100 - extractionPercent);
                const riskLevel = extractionPercent > 100 ? 'High' : extractionPercent > 90 ? 'Critical' : extractionPercent > 70 ? 'Medium' : 'Low';
                
                return (
                  <tr key={state.id}>
                    <td>{state.name}</td>
                    <td>
                      <div className="score-bar">
                        <div 
                          className="score-fill"
                          style={{ 
                            width: `${sustainabilityScore}%`,
                            backgroundColor: sustainabilityScore > 70 ? '#22c55e' : sustainabilityScore > 50 ? '#eab308' : '#ef4444'
                          }}
                        ></div>
                        <span>{sustainabilityScore.toFixed(0)}/100</span>
                      </div>
                    </td>
                    <td>
                      <span className={`risk-badge ${riskLevel.toLowerCase()}`}>
                        {riskLevel}
                      </span>
                    </td>
                    <td className="recommendations">
                      {riskLevel === 'High' && 'Immediate intervention required, ban new borewells'}
                      {riskLevel === 'Critical' && 'Strict regulation, promote water conservation'}
                      {riskLevel === 'Medium' && 'Monitor closely, implement efficiency measures'}
                      {riskLevel === 'Low' && 'Maintain current practices, sustainable development'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderCategoryAnalysis = () => (
    <div className="analysis-content">
      <div className="category-overview">
        <h3>Assessment Category Deep Dive</h3>
        <div className="category-stats">
          {Object.entries(assessmentCategories).map(([key, category]) => (
            <div key={key} className="category-stat-card">
              <div 
                className="category-header"
                style={{ backgroundColor: category.color }}
              >
                <h4>{category.name}</h4>
                <span className="category-count">{category.count.toLocaleString()}</span>
              </div>
              <div className="category-details">
                <p><strong>Criteria:</strong> {category.criteria}</p>
                <p>{category.description}</p>
                <div className="category-percentage">
                  {((category.count / nationalStats[selectedYear].totalAssessmentUnits) * 100).toFixed(1)}% of total units
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderActiveAnalysis = () => {
    switch (selectedAnalysis) {
      case 'overview':
        return renderOverviewAnalysis();
      case 'trends':
        return renderTrendAnalysis();
      case 'comparison':
        return renderStateComparison();
      case 'categories':
        return renderCategoryAnalysis();
      default:
        return renderOverviewAnalysis();
    }
  };

  return (
    <div className="analysis-view">
      <div className="analysis-header">
        <h2>Advanced Analytical Tools</h2>
        <p>Comprehensive data analysis and insights for {selectedYear}</p>
      </div>

      <div className="analysis-controls">
        <div className="analysis-selector">
          {analysisTypes.map(type => (
            <button
              key={type.id}
              className={`analysis-button ${selectedAnalysis === type.id ? 'active' : ''}`}
              onClick={() => setSelectedAnalysis(type.id)}
            >
              <span className="analysis-icon">{type.icon}</span>
              {type.name}
            </button>
          ))}
        </div>
      </div>

      {renderActiveAnalysis()}
    </div>
  );
};

export default AnalysisView;
