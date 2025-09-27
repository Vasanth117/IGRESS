import React, { useState } from 'react';
import { FaChartBar, FaChartLine, FaChartPie, FaTable, FaDownload, FaExpand, FaCompress, FaTimes, FaInfoCircle } from 'react-icons/fa';
import { MdTrendingUp, MdTrendingDown, MdShowChart } from 'react-icons/md';
import './RightPanel.css';

const RightPanel = ({ selectedLocation, assessmentData, onClose }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [chartType, setChartType] = useState('bar');
  const [isExpanded, setIsExpanded] = useState(false);
  // const [selectedYears, setSelectedYears] = useState(['2024', '2023', '2022']); // Removed for now

  // Sample data - in real app, this would come from API based on selectedLocation
  const locationData = {
    name: selectedLocation?.name || 'Punjab',
    code: selectedLocation?.code || 'PB',
    coordinates: [30.7333, 76.7794],
    area: 50362, // sq km
    population: 27743338,
    districts: 23,
    blocks: 143,
    villages: 12278,
    climateZone: 'Semi-arid',
    hydrogeology: 'Alluvial aquifer system',
    neighbors: ['Haryana', 'Himachal Pradesh', 'Rajasthan', 'Jammu & Kashmir'],
    lastUpdated: '2024-03-15T10:30:00Z'
  };

  const assessmentDetails = {
    currentYear: {
      year: 2024,
      recharge: 23.78, // BCM
      availability: 20.35,
      draft: 33.65,
      development: 165.2, // %
      quality: {
        excellent: 15,
        good: 25,
        permissible: 35,
        poor: 25
      },
      confidence: 'High',
      methodology: 'GEC-2015',
      dataPoints: 1247,
      fieldVerified: 89.5 // %
    },
    previousYear: {
      year: 2023,
      recharge: 22.45,
      availability: 19.18,
      draft: 32.87,
      development: 171.4,
      quality: {
        excellent: 12,
        good: 23,
        permissible: 38,
        poor: 27
      }
    },
    trend: {
      recharge: 5.9, // % change
      availability: 6.1,
      draft: 2.4,
      development: -3.6
    }
  };

  // const timeSeriesData = {
  //   labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
  //   datasets: [
  //     {
  //       label: 'Annual Recharge (BCM)',
  //       data: [21.2, 19.8, 20.5, 22.1, 22.45, 23.78],
  //       borderColor: '#28a745',
  //       backgroundColor: 'rgba(40, 167, 69, 0.1)',
  //       tension: 0.4
  //     },
  //     {
  //       label: 'Annual Draft (BCM)',
  //       data: [30.2, 31.1, 31.8, 32.3, 32.87, 33.65],
  //       borderColor: '#dc3545',
  //       backgroundColor: 'rgba(220, 53, 69, 0.1)',
  //       tension: 0.4
  //     },
  //     {
  //       label: 'Net Availability (BCM)',
  //       data: [18.1, 16.9, 17.5, 18.9, 19.18, 20.35],
  //       borderColor: '#007bff',
  //       backgroundColor: 'rgba(0, 123, 255, 0.1)',
  //       tension: 0.4
  //     }
  //   ]
  // };

  // const developmentStageData = {
  //   labels: ['Safe (<70%)', 'Semi-Critical (70-90%)', 'Critical (90-100%)', 'Over-exploited (>100%)'],
  //   datasets: [{
  //     data: [12, 18, 23, 47], // percentage of blocks in each category
  //     backgroundColor: ['#28a745', '#ffc107', '#fd7e14', '#dc3545'],
  //     borderWidth: 2,
  //     borderColor: '#fff'
  //   }]
  // };

  // const qualityData = {
  //   labels: ['Excellent', 'Good', 'Permissible', 'Poor'],
  //   datasets: [{
  //     data: [35, 28, 25, 12],
  //     backgroundColor: ['#28a745', '#17a2b8', '#ffc107', '#dc3545'],
  //     borderWidth: 2,
  //     borderColor: '#fff'
  //   }]
  // };

  // const comparativeData = {
  //   labels: ['Punjab', 'Haryana', 'Rajasthan', 'Gujarat', 'National Avg'],
  //   datasets: [{
  //     label: 'Development Stage (%)',
  //     data: [149, 133, 140, 62, 63],
  //     backgroundColor: 'rgba(220, 53, 69, 0.6)',
  //     borderColor: '#007bff',
  //     borderWidth: 2
  //   }]
  // };

  // const chartOptions = {
  //   responsive: true,
  //   maintainAspectRatio: false,
  //   plugins: {
  //     legend: {
  //       position: 'top',
  //       labels: {
  //         usePointStyle: true,
  //         padding: 15,
  //         font: {
  //           size: 12
  //         }
  //       }
  //     },
  //     tooltip: {
  //       backgroundColor: 'rgba(0, 0, 0, 0.8)',
  //       titleColor: '#fff',
  //       bodyColor: '#fff',
  //       borderColor: '#007bff',
  //       borderWidth: 1,
  //       cornerRadius: 6,
  //       displayColors: true
  //     }
  //   },
  //   scales: {
  //     x: {
  //       grid: {
  //         display: false
  //       },
  //       ticks: {
  //         font: {
  //           size: 11
  //         }
  //       }
  //     },
  //     y: {
  //       grid: {
  //         color: 'rgba(0, 0, 0, 0.1)'
  //       },
  //       ticks: {
  //         font: {
  //           size: 11
  //         }
  //       }
  //     }
  //   }
  // };

  const renderChart = () => {
    // const commonProps = {
    //   options: chartOptions,
    //   height: 300
    // };

    switch (chartType) {
      case 'line':
        return <div className="chart-placeholder">Line Chart - Chart.js integration pending</div>;
      case 'pie':
        return <div className="chart-placeholder">Pie Chart - Chart.js integration pending</div>;
      case 'doughnut':
        return <div className="chart-placeholder">Doughnut Chart - Chart.js integration pending</div>;
      case 'radar':
        return <div className="chart-placeholder">Radar Chart - Chart.js integration pending</div>;
      case 'scatter':
        return <div className="chart-placeholder">Scatter Chart - Chart.js integration pending</div>;
      default:
        return <div className="chart-placeholder">Bar Chart - Chart.js integration pending</div>;
    }
  };

  const getChangeIcon = (change) => {
    if (change > 0) return <MdTrendingUp className="trend-up" />;
    if (change < 0) return <MdTrendingDown className="trend-down" />;
    return <MdShowChart className="trend-neutral" />;
  };

  const getChangeClass = (change) => {
    if (change > 0) return 'positive';
    if (change < 0) return 'negative';
    return 'neutral';
  };

  return (
    <div className={`right-panel ${isExpanded ? 'expanded' : ''}`}>
      <div className="panel-header">
        <div className="panel-title">
          <h3>{locationData.name} Details</h3>
          <span className="location-code">{locationData.code}</span>
        </div>
        <div className="panel-actions">
          <button 
            className="panel-btn"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? <FaCompress /> : <FaExpand />}
          </button>
          {onClose && (
            <button 
              className="panel-btn close-btn"
              onClick={onClose}
              title="Close Panel"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      <div className="panel-tabs">
        <button 
          className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
          onClick={() => setActiveTab('details')}
        >
          <FaInfoCircle />
          Details
        </button>
        <button 
          className={`tab-btn ${activeTab === 'data' ? 'active' : ''}`}
          onClick={() => setActiveTab('data')}
        >
          <FaTable />
          Data
        </button>
        <button 
          className={`tab-btn ${activeTab === 'charts' ? 'active' : ''}`}
          onClick={() => setActiveTab('charts')}
        >
          <FaChartBar />
          Charts
        </button>
      </div>

      <div className="panel-content">
        {activeTab === 'details' && (
          <div className="details-tab">
            <div className="location-info">
              <h4>Location Information</h4>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Coordinates:</span>
                  <span className="info-value">
                    {locationData.coordinates[0].toFixed(4)}°N, {locationData.coordinates[1].toFixed(4)}°E
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Total Area:</span>
                  <span className="info-value">{locationData.area.toLocaleString()} sq km</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Population:</span>
                  <span className="info-value">{locationData.population.toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Districts:</span>
                  <span className="info-value">{locationData.districts}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Blocks:</span>
                  <span className="info-value">{locationData.blocks}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Villages:</span>
                  <span className="info-value">{locationData.villages.toLocaleString()}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Climate Zone:</span>
                  <span className="info-value">{locationData.climateZone}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Hydrogeology:</span>
                  <span className="info-value">{locationData.hydrogeology}</span>
                </div>
              </div>
            </div>

            <div className="neighbors-info">
              <h4>Neighboring Regions</h4>
              <div className="neighbors-list">
                {locationData.neighbors.map(neighbor => (
                  <span key={neighbor} className="neighbor-tag">{neighbor}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'data' && (
          <div className="data-tab">
            <div className="assessment-summary">
              <h4>Assessment Data Summary</h4>
              <div className="data-cards">
                <div className="data-card primary">
                  <div className="card-header">
                    <span className="card-title">Annual Recharge</span>
                    <div className="card-trend">
                      {getChangeIcon(assessmentDetails.trend.recharge)}
                      <span className={`trend-value ${getChangeClass(assessmentDetails.trend.recharge)}`}>
                        {assessmentDetails.trend.recharge > 0 ? '+' : ''}{assessmentDetails.trend.recharge}%
                      </span>
                    </div>
                  </div>
                  <div className="card-value">
                    {assessmentDetails.currentYear.recharge} BCM
                  </div>
                  <div className="card-subtitle">
                    Previous: {assessmentDetails.previousYear.recharge} BCM
                  </div>
                </div>

                <div className="data-card success">
                  <div className="card-header">
                    <span className="card-title">Net Availability</span>
                    <div className="card-trend">
                      {getChangeIcon(assessmentDetails.trend.availability)}
                      <span className={`trend-value ${getChangeClass(assessmentDetails.trend.availability)}`}>
                        {assessmentDetails.trend.availability > 0 ? '+' : ''}{assessmentDetails.trend.availability}%
                      </span>
                    </div>
                  </div>
                  <div className="card-value">
                    {assessmentDetails.currentYear.availability} BCM
                  </div>
                  <div className="card-subtitle">
                    Previous: {assessmentDetails.previousYear.availability} BCM
                  </div>
                </div>

                <div className="data-card warning">
                  <div className="card-header">
                    <span className="card-title">Annual Draft</span>
                    <div className="card-trend">
                      {getChangeIcon(assessmentDetails.trend.draft)}
                      <span className={`trend-value ${getChangeClass(assessmentDetails.trend.draft)}`}>
                        {assessmentDetails.trend.draft > 0 ? '+' : ''}{assessmentDetails.trend.draft}%
                      </span>
                    </div>
                  </div>
                  <div className="card-value">
                    {assessmentDetails.currentYear.draft} BCM
                  </div>
                  <div className="card-subtitle">
                    Previous: {assessmentDetails.previousYear.draft} BCM
                  </div>
                </div>

                <div className="data-card danger">
                  <div className="card-header">
                    <span className="card-title">Development Stage</span>
                    <div className="card-trend">
                      {getChangeIcon(assessmentDetails.trend.development)}
                      <span className={`trend-value ${getChangeClass(assessmentDetails.trend.development)}`}>
                        {assessmentDetails.trend.development > 0 ? '+' : ''}{assessmentDetails.trend.development}%
                      </span>
                    </div>
                  </div>
                  <div className="card-value">
                    {assessmentDetails.currentYear.development}%
                  </div>
                  <div className="card-subtitle">
                    Previous: {assessmentDetails.previousYear.development}%
                  </div>
                </div>
              </div>
            </div>

            <div className="data-quality">
              <h4>Data Quality Indicators</h4>
              <div className="quality-metrics">
                <div className="quality-item">
                  <span className="quality-label">Confidence Level:</span>
                  <span className="quality-value high">{assessmentDetails.currentYear.confidence}</span>
                </div>
                <div className="quality-item">
                  <span className="quality-label">Methodology:</span>
                  <span className="quality-value">{assessmentDetails.currentYear.methodology}</span>
                </div>
                <div className="quality-item">
                  <span className="quality-label">Data Points:</span>
                  <span className="quality-value">{assessmentDetails.currentYear.dataPoints.toLocaleString()}</span>
                </div>
                <div className="quality-item">
                  <span className="quality-label">Field Verified:</span>
                  <span className="quality-value">{assessmentDetails.currentYear.fieldVerified}%</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'charts' && (
          <div className="charts-tab">
            <div className="chart-controls">
              <div className="chart-type-selector">
                <button 
                  className={`chart-type-btn ${chartType === 'bar' ? 'active' : ''}`}
                  onClick={() => setChartType('bar')}
                  title="Bar Chart"
                >
                  <FaChartBar />
                </button>
                <button 
                  className={`chart-type-btn ${chartType === 'line' ? 'active' : ''}`}
                  onClick={() => setChartType('line')}
                  title="Line Chart"
                >
                  <FaChartLine />
                </button>
                <button 
                  className={`chart-type-btn ${chartType === 'pie' ? 'active' : ''}`}
                  onClick={() => setChartType('pie')}
                  title="Pie Chart"
                >
                  <FaChartPie />
                </button>
                <button 
                  className={`chart-type-btn ${chartType === 'doughnut' ? 'active' : ''}`}
                  onClick={() => setChartType('doughnut')}
                  title="Doughnut Chart"
                >
                  <FaChartPie />
                </button>
              </div>
              <button className="download-btn" title="Download Chart">
                <FaDownload />
              </button>
            </div>

            <div className="chart-container">
              {renderChart()}
            </div>

            <div className="chart-description">
              <h5>Chart Analysis</h5>
              <p>
                {chartType === 'bar' && "Comparative analysis showing current vs previous year data across key groundwater parameters."}
                {chartType === 'line' && "Time series analysis showing trends in groundwater recharge, draft, and availability over the past 6 years."}
                {chartType === 'pie' && "Distribution of blocks by groundwater development stage categories."}
                {chartType === 'doughnut' && "Groundwater quality distribution across different quality categories."}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="panel-footer">
        <div className="last-updated">
          Last Updated: {new Date(locationData.lastUpdated).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </div>
        <div className="export-actions">
          <button className="export-btn">
            <FaDownload />
            Export PDF
          </button>
          <button className="export-btn">
            <FaTable />
            Export Excel
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightPanel;
