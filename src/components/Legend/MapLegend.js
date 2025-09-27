import React, { useState } from 'react';
import { FaEye, FaEyeSlash, FaCog, FaInfoCircle, FaSlidersH, FaPalette } from 'react-icons/fa';
import { MdLayers, MdColorLens, MdTune } from 'react-icons/md';
import './MapLegend.css';

const MapLegend = ({ 
  onLayerToggle, 
  onTransparencyChange, 
  onColorSchemeChange, 
  onClassificationChange,
  visibleLayers = {},
  currentColorScheme = 'default',
  currentClassification = 'natural'
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeSection, setActiveSection] = useState('legend');

  // Color scale definitions for groundwater development stages
  const colorScales = {
    default: [
      { range: '< 70%', color: '#28a745', label: 'Safe', description: 'Excellent groundwater status' },
      { range: '70-90%', color: '#ffc107', label: 'Semi-Critical', description: 'Caution required' },
      { range: '90-100%', color: '#fd7e14', label: 'Critical', description: 'Immediate attention needed' },
      { range: '> 100%', color: '#dc3545', label: 'Over-exploited', description: 'Urgent intervention required' },
      { range: 'Saline', color: '#17a2b8', label: 'Saline Areas', description: 'Saline groundwater' },
      { range: 'Quality', color: '#6f42c1', label: 'Quality Affected', description: 'Quality issues present' },
      { range: 'No Data', color: '#6c757d', label: 'No Data', description: 'Insufficient data available' }
    ],
    colorblind: [
      { range: '< 70%', color: '#2166ac', label: 'Safe', description: 'Excellent groundwater status' },
      { range: '70-90%', color: '#5aae61', label: 'Semi-Critical', description: 'Caution required' },
      { range: '90-100%', color: '#fdbf6f', label: 'Critical', description: 'Immediate attention needed' },
      { range: '> 100%', color: '#d73027', label: 'Over-exploited', description: 'Urgent intervention required' },
      { range: 'Saline', color: '#762a83', label: 'Saline Areas', description: 'Saline groundwater' },
      { range: 'Quality', color: '#1b7837', label: 'Quality Affected', description: 'Quality issues present' },
      { range: 'No Data', color: '#636363', label: 'No Data', description: 'Insufficient data available' }
    ]
  };

  const layerControls = [
    { id: 'boundaries', label: 'Administrative Boundaries', type: 'vector', visible: true },
    { id: 'assessment', label: 'Assessment Data', type: 'data', visible: true },
    { id: 'quality', label: 'Quality Parameters', type: 'data', visible: false },
    { id: 'infrastructure', label: 'Wells & Pumps', type: 'point', visible: false },
    { id: 'rainfall', label: 'Rainfall Data', type: 'raster', visible: false },
    { id: 'landuse', label: 'Land Use Classification', type: 'raster', visible: false },
    { id: 'geology', label: 'Geological Formations', type: 'vector', visible: false },
    { id: 'rivers', label: 'River Systems', type: 'vector', visible: false }
  ];

  const colorSchemes = [
    { id: 'default', name: 'Default', description: 'Standard color scheme' },
    { id: 'colorblind', name: 'Colorblind Friendly', description: 'Accessible colors' },
    { id: 'grayscale', name: 'Grayscale', description: 'Black and white' },
    { id: 'high-contrast', name: 'High Contrast', description: 'Enhanced visibility' }
  ];

  const classificationMethods = [
    { id: 'natural', name: 'Natural Breaks', description: 'Jenks natural breaks' },
    { id: 'equal', name: 'Equal Intervals', description: 'Equal-sized ranges' },
    { id: 'quantile', name: 'Quantiles', description: 'Equal number of features' },
    { id: 'standard', name: 'Standard Deviation', description: 'Based on std deviation' }
  ];

  const dataUnits = [
    { parameter: 'Recharge', unit: 'MCM (Million Cubic Meters)', symbol: 'MCM' },
    { parameter: 'Availability', unit: 'MCM (Million Cubic Meters)', symbol: 'MCM' },
    { parameter: 'Draft', unit: 'MCM (Million Cubic Meters)', symbol: 'MCM' },
    { parameter: 'Development Stage', unit: 'Percentage (%)', symbol: '%' },
    { parameter: 'Quality', unit: 'mg/L (milligrams per liter)', symbol: 'mg/L' }
  ];

  const dataSource = {
    organization: 'Central Ground Water Board (CGWB)',
    methodology: 'GEC-2015 Methodology',
    assessmentYear: '2024-25',
    lastUpdate: '2024-03-15',
    reference: 'National Aquifer Mapping Programme'
  };

  const handleLayerToggle = (layerId) => {
    if (onLayerToggle) {
      onLayerToggle(layerId);
    }
  };

  const handleTransparencyChange = (layerId, value) => {
    if (onTransparencyChange) {
      onTransparencyChange(layerId, value);
    }
  };

  return (
    <div className={`map-legend ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="legend-header">
        <div className="legend-title">
          <MdLayers className="legend-icon" />
          <span>Map Legend & Controls</span>
        </div>
        <button 
          className="toggle-btn"
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? "Collapse Legend" : "Expand Legend"}
        >
          {isExpanded ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>

      {isExpanded && (
        <div className="legend-content">
          <div className="legend-tabs">
            <button 
              className={`legend-tab ${activeSection === 'legend' ? 'active' : ''}`}
              onClick={() => setActiveSection('legend')}
            >
              <FaInfoCircle />
              Legend
            </button>
            <button 
              className={`legend-tab ${activeSection === 'layers' ? 'active' : ''}`}
              onClick={() => setActiveSection('layers')}
            >
              <MdLayers />
              Layers
            </button>
            <button 
              className={`legend-tab ${activeSection === 'controls' ? 'active' : ''}`}
              onClick={() => setActiveSection('controls')}
            >
              <FaCog />
              Controls
            </button>
          </div>

          <div className="legend-body">
            {activeSection === 'legend' && (
              <div className="legend-section">
                <div className="color-scale">
                  <h4>Groundwater Development Stage</h4>
                  <div className="scale-items">
                    {colorScales[currentColorScheme].map((item, index) => (
                      <div key={index} className="scale-item">
                        <div 
                          className="color-box"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <div className="scale-info">
                          <div className="scale-range">{item.range}</div>
                          <div className="scale-label">{item.label}</div>
                          <div className="scale-description">{item.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="symbols-section">
                  <h4>Map Symbols</h4>
                  <div className="symbol-items">
                    <div className="symbol-item">
                      <div className="symbol-icon state-boundary"></div>
                      <span>State Boundaries</span>
                    </div>
                    <div className="symbol-item">
                      <div className="symbol-icon district-boundary"></div>
                      <span>District Boundaries</span>
                    </div>
                    <div className="symbol-item">
                      <div className="symbol-icon block-boundary"></div>
                      <span>Block Boundaries</span>
                    </div>
                    <div className="symbol-item">
                      <div className="symbol-icon river-line"></div>
                      <span>Rivers</span>
                    </div>
                    <div className="symbol-item">
                      <div className="symbol-icon city-marker"></div>
                      <span>Major Cities</span>
                    </div>
                    <div className="symbol-item">
                      <div className="symbol-icon capital-marker"></div>
                      <span>Capital Cities</span>
                    </div>
                  </div>
                </div>

                <div className="units-section">
                  <h4>Units & Specifications</h4>
                  <div className="units-list">
                    {dataUnits.map((unit, index) => (
                      <div key={index} className="unit-item">
                        <span className="unit-parameter">{unit.parameter}:</span>
                        <span className="unit-value">{unit.unit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="source-section">
                  <h4>Data Source</h4>
                  <div className="source-info">
                    <div className="source-item">
                      <strong>Organization:</strong> {dataSource.organization}
                    </div>
                    <div className="source-item">
                      <strong>Methodology:</strong> {dataSource.methodology}
                    </div>
                    <div className="source-item">
                      <strong>Assessment Year:</strong> {dataSource.assessmentYear}
                    </div>
                    <div className="source-item">
                      <strong>Last Updated:</strong> {dataSource.lastUpdate}
                    </div>
                    <div className="source-item">
                      <strong>Reference:</strong> {dataSource.reference}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'layers' && (
              <div className="layers-section">
                <h4>Layer Controls</h4>
                <div className="layer-list">
                  {layerControls.map((layer) => (
                    <div key={layer.id} className="layer-control">
                      <div className="layer-header">
                        <label className="layer-checkbox">
                          <input 
                            type="checkbox"
                            checked={visibleLayers[layer.id] !== false}
                            onChange={() => handleLayerToggle(layer.id)}
                          />
                          <span className="checkmark"></span>
                          <span className="layer-name">{layer.label}</span>
                        </label>
                        <span className={`layer-type ${layer.type}`}>{layer.type}</span>
                      </div>
                      
                      {visibleLayers[layer.id] !== false && (
                        <div className="layer-controls">
                          <div className="transparency-control">
                            <label>Opacity:</label>
                            <input 
                              type="range"
                              min="0"
                              max="100"
                              defaultValue="100"
                              className="transparency-slider"
                              onChange={(e) => handleTransparencyChange(layer.id, e.target.value)}
                            />
                            <span className="opacity-value">100%</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'controls' && (
              <div className="controls-section">
                <div className="control-group">
                  <h4>
                    <MdColorLens className="control-icon" />
                    Color Scheme
                  </h4>
                  <div className="color-scheme-selector">
                    {colorSchemes.map((scheme) => (
                      <label key={scheme.id} className="scheme-option">
                        <input 
                          type="radio"
                          name="colorScheme"
                          value={scheme.id}
                          checked={currentColorScheme === scheme.id}
                          onChange={() => onColorSchemeChange && onColorSchemeChange(scheme.id)}
                        />
                        <span className="scheme-name">{scheme.name}</span>
                        <span className="scheme-description">{scheme.description}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="control-group">
                  <h4>
                    <MdTune className="control-icon" />
                    Classification Method
                  </h4>
                  <div className="classification-selector">
                    {classificationMethods.map((method) => (
                      <label key={method.id} className="method-option">
                        <input 
                          type="radio"
                          name="classification"
                          value={method.id}
                          checked={currentClassification === method.id}
                          onChange={() => onClassificationChange && onClassificationChange(method.id)}
                        />
                        <span className="method-name">{method.name}</span>
                        <span className="method-description">{method.description}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="control-group">
                  <h4>
                    <FaSlidersH className="control-icon" />
                    Data Normalization
                  </h4>
                  <div className="normalization-controls">
                    <label className="control-checkbox">
                      <input type="checkbox" defaultChecked />
                      <span className="checkmark"></span>
                      <span>Remove outliers</span>
                    </label>
                    <label className="control-checkbox">
                      <input type="checkbox" />
                      <span className="checkmark"></span>
                      <span>Apply smoothing</span>
                    </label>
                    <label className="control-checkbox">
                      <input type="checkbox" defaultChecked />
                      <span className="checkmark"></span>
                      <span>Interpolate missing values</span>
                    </label>
                  </div>
                </div>

                <div className="control-group">
                  <h4>
                    <FaPalette className="control-icon" />
                    Visualization Options
                  </h4>
                  <div className="visualization-controls">
                    <div className="control-item">
                      <label>Pattern Overlay:</label>
                      <select className="control-select">
                        <option value="none">None</option>
                        <option value="stripes">Stripes</option>
                        <option value="dots">Dots</option>
                        <option value="crosshatch">Crosshatch</option>
                      </select>
                    </div>
                    <div className="control-item">
                      <label>Border Style:</label>
                      <select className="control-select">
                        <option value="solid">Solid</option>
                        <option value="dashed">Dashed</option>
                        <option value="dotted">Dotted</option>
                      </select>
                    </div>
                    <div className="control-item">
                      <label>Label Display:</label>
                      <select className="control-select">
                        <option value="auto">Auto</option>
                        <option value="always">Always</option>
                        <option value="never">Never</option>
                        <option value="hover">On Hover</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MapLegend;
