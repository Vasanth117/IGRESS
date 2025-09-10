import React, { useState, useMemo } from 'react';
import { stateData, nationalStats, componentData } from '../../data/sampleData';
import './MISView.css';

const MISView = ({ selectedYear }) => {
  const [sortField, setSortField] = useState('name');
  const [sortDirection, setSortDirection] = useState('asc');
  const [filterText, setFilterText] = useState('');
  const [selectedComponent, setSelectedComponent] = useState('all');

  const stats = nationalStats[selectedYear];

  const sortedAndFilteredData = useMemo(() => {
    let filtered = stateData.filter(state => 
      state.name.toLowerCase().includes(filterText.toLowerCase())
    );

    return filtered.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];
      
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });
  }, [stateData, sortField, sortDirection, filterText]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const calculatePercentage = (value, total) => {
    return total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
  };

  return (
    <div className="mis-view">
      <div className="mis-header">
        <h2>Management Information System (MIS)</h2>
        <p>Comprehensive tabular data presentation and analysis for {selectedYear}</p>
      </div>

      <div className="mis-content">
        <div className="summary-cards">
          <div className="summary-card">
            <h3>National Summary</h3>
            <div className="summary-grid">
              <div className="summary-item">
                <span className="label">Total Assessment Units</span>
                <span className="value">{stats.totalAssessmentUnits.toLocaleString()}</span>
              </div>
              <div className="summary-item">
                <span className="label">Total Extractable Resources</span>
                <span className="value">{stats.annualExtractableResources} BCM</span>
              </div>
              <div className="summary-item">
                <span className="label">Total Extraction</span>
                <span className="value">{stats.totalGroundWaterExtraction} BCM</span>
              </div>
              <div className="summary-item">
                <span className="label">National Extraction %</span>
                <span className="value">
                  {((stats.totalGroundWaterExtraction / stats.annualExtractableResources) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          <div className="summary-card">
            <h3>Component Analysis</h3>
            <div className="component-selector">
              <button 
                className={selectedComponent === 'all' ? 'active' : ''}
                onClick={() => setSelectedComponent('all')}
              >
                All Components
              </button>
              {Object.entries(componentData).map(([key, component]) => (
                <button
                  key={key}
                  className={selectedComponent === key ? 'active' : ''}
                  onClick={() => setSelectedComponent(key)}
                >
                  {component.name} ({component.code})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="data-controls">
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search states..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="export-controls">
            <button className="export-btn">📊 Export to Excel</button>
            <button className="export-btn">📄 Generate Report</button>
          </div>
        </div>

        <div className="data-table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('name')} className="sortable">
                  State/UT {getSortIcon('name')}
                </th>
                <th onClick={() => handleSort('districts')} className="sortable">
                  Districts {getSortIcon('districts')}
                </th>
                <th onClick={() => handleSort('assessmentUnits')} className="sortable">
                  Assessment Units {getSortIcon('assessmentUnits')}
                </th>
                <th onClick={() => handleSort('rainfall')} className="sortable">
                  Rainfall (mm) {getSortIcon('rainfall')}
                </th>
                <th onClick={() => handleSort('recharge')} className="sortable">
                  Recharge (BCM) {getSortIcon('recharge')}
                </th>
                <th onClick={() => handleSort('extraction')} className="sortable">
                  Extraction (BCM) {getSortIcon('extraction')}
                </th>
                <th onClick={() => handleSort('resources')} className="sortable">
                  Resources (BCM) {getSortIcon('resources')}
                </th>
                <th>Extraction %</th>
                <th>Category Distribution</th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFilteredData.map((state) => {
                const extractionPercent = ((state.extraction / state.resources) * 100).toFixed(1);
                const totalCategoryUnits = Object.values(state.categories).reduce((sum, val) => sum + val, 0);
                
                return (
                  <tr key={state.id}>
                    <td className="state-name">
                      <strong>{state.name}</strong>
                      <span className="state-code">({state.id})</span>
                    </td>
                    <td>{state.districts}</td>
                    <td>{state.assessmentUnits.toLocaleString()}</td>
                    <td>{state.rainfall.toLocaleString()}</td>
                    <td>{state.recharge}</td>
                    <td>{state.extraction}</td>
                    <td>{state.resources}</td>
                    <td>
                      <span className={`extraction-percent ${extractionPercent > 100 ? 'over-exploited' : extractionPercent > 90 ? 'critical' : extractionPercent > 70 ? 'semi-critical' : 'safe'}`}>
                        {extractionPercent}%
                      </span>
                    </td>
                    <td>
                      <div className="category-distribution">
                        <div className="category-item safe">
                          <span>Safe: {state.categories.safe}</span>
                          <span>({calculatePercentage(state.categories.safe, totalCategoryUnits)}%)</span>
                        </div>
                        <div className="category-item semi-critical">
                          <span>Semi-Critical: {state.categories.semiCritical}</span>
                          <span>({calculatePercentage(state.categories.semiCritical, totalCategoryUnits)}%)</span>
                        </div>
                        <div className="category-item critical">
                          <span>Critical: {state.categories.critical}</span>
                          <span>({calculatePercentage(state.categories.critical, totalCategoryUnits)}%)</span>
                        </div>
                        <div className="category-item over-exploited">
                          <span>Over-Exploited: {state.categories.overExploited}</span>
                          <span>({calculatePercentage(state.categories.overExploited, totalCategoryUnits)}%)</span>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <p>Showing {sortedAndFilteredData.length} of {stateData.length} states/UTs</p>
          <p>Data as per GEC-2015 methodology for assessment year {selectedYear}</p>
        </div>
      </div>
    </div>
  );
};

export default MISView;
