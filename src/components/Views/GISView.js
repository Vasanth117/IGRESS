import React, { useState } from 'react';
import { MapContainer, TileLayer, LayersControl } from 'react-leaflet';
import { stateData, assessmentCategories } from '../../data/sampleData';
import MapLegend from '../Map/MapLegend';
import MapControls from '../Map/MapControls';
import CategoryStats from '../Map/CategoryStats';
import AnimatedMapMarker from '../Animations/AnimatedMapMarker';
import AdvancedSearch from '../Animations/AdvancedSearch';
import './GISView.css';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const GISView = ({ selectedYear }) => {
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]);
  const [mapZoom, setMapZoom] = useState(5);
  const [filteredStates, setFilteredStates] = useState(stateData);

  const getCategoryColor = (state) => {
    const totalUnits = state.categories.safe + state.categories.semiCritical + 
                      state.categories.critical + state.categories.overExploited;
    
    if (totalUnits === 0) return assessmentCategories.hillyNoData.color;
    
    const overExploitedRatio = state.categories.overExploited / totalUnits;
    const criticalRatio = state.categories.critical / totalUnits;
    const semiCriticalRatio = state.categories.semiCritical / totalUnits;
    
    if (overExploitedRatio > 0.3) return assessmentCategories.overExploited.color;
    if (criticalRatio > 0.2) return assessmentCategories.critical.color;
    if (semiCriticalRatio > 0.3) return assessmentCategories.semiCritical.color;
    return assessmentCategories.safe.color;
  };

  const getMarkerSize = (state) => {
    const baseSize = 15;
    const sizeMultiplier = Math.log(state.assessmentUnits) / Math.log(10);
    return Math.max(baseSize, baseSize * sizeMultiplier * 0.8);
  };

  const handleStateClick = (state) => {
    const coordinates = getStateCoordinates(state.id);
    setSelectedState(state);
    setMapCenter(coordinates);
    setMapZoom(7);
  };

  const resetView = () => {
    setSelectedState(null);
    setMapCenter([20.5937, 78.9629]);
    setMapZoom(5);
  };

  const getStateCoordinates = (stateId) => {
    const coordinates = {
      "AP": [15.9129, 79.7400], "AR": [28.2180, 94.7278], "AS": [26.2006, 92.9376],
      "BR": [25.0961, 85.3131], "CG": [21.2787, 81.8661], "GA": [15.2993, 74.1240],
      "GJ": [23.0225, 72.5714], "HR": [29.0588, 76.0856], "HP": [31.1048, 77.1734],
      "JH": [23.6102, 85.2799], "KA": [15.3173, 75.7139], "KL": [10.8505, 76.2711],
      "MP": [22.9734, 78.6569], "MH": [19.7515, 75.7139], "MN": [24.6637, 93.9063],
      "ML": [25.4670, 91.3662], "MZ": [23.1645, 92.9376], "NL": [26.1584, 94.5624],
      "OD": [20.9517, 85.0985], "PB": [31.1471, 75.3412], "RJ": [27.0238, 74.2179],
      "SK": [27.5330, 88.5122], "TN": [11.1271, 78.6569], "TS": [18.1124, 79.0193],
      "TR": [23.9408, 91.9882], "UP": [26.8467, 80.9462], "UK": [30.0668, 79.0193],
      "WB": [22.9868, 87.8550], "AN": [11.7401, 92.6586], "CH": [30.7333, 76.7794],
      "DH": [20.1809, 73.0169], "DL": [28.7041, 77.1025], "JK": [34.0837, 74.7973],
      "LA": [34.1526, 77.5771], "LD": [10.5667, 72.6417], "PY": [11.9416, 79.8083]
    };
    return coordinates[stateId] || [20.5937, 78.9629];
  };

  const getDominantCategory = (state) => {
    const categories = state.categories;
    const max = Math.max(categories.safe, categories.semiCritical, categories.critical, categories.overExploited);
    
    if (max === categories.overExploited) return 'overExploited';
    if (max === categories.critical) return 'critical';
    if (max === categories.semiCritical) return 'semiCritical';
    return 'safe';
  };

  const categoryFilteredStates = selectedCategory === 'all' 
    ? filteredStates 
    : filteredStates.filter(state => {
        const dominantCategory = getDominantCategory(state);
        return dominantCategory === selectedCategory;
      });

  return (
    <div className="gis-view">
      <div className="gis-header">
        <h2>Interactive GIS Mapping System</h2>
        <p>Explore India's groundwater resources through interactive visualization</p>
      </div>
      
      <AdvancedSearch 
        onFilterChange={setFilteredStates}
        onStateSelect={(state) => {
          setSelectedState(state);
          const coordinates = getStateCoordinates(state.id);
          setMapCenter(coordinates);
          setMapZoom(7);
        }}
      />
      
      <div className="gis-content">
        <div className="map-section">
          <MapControls 
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onResetView={resetView}
            currentView={selectedState ? selectedState.name : 'India Overview'}
          />
          
          <div className="map-container">
            <MapContainer 
              center={mapCenter} 
              zoom={mapZoom} 
              style={{ height: '600px', width: '100%' }}
              key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
            >
              <LayersControl position="topright">
                <LayersControl.BaseLayer checked name="OpenStreetMap">
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                </LayersControl.BaseLayer>
                
                <LayersControl.BaseLayer name="Satellite">
                  <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
                  />
                </LayersControl.BaseLayer>
              </LayersControl>

              {categoryFilteredStates.map((state, index) => {
                const coordinates = getStateCoordinates(state.id);
                if (!coordinates || coordinates.length !== 2) {
                  return null;
                }
                
                return (
                  <AnimatedMapMarker
                    key={state.id}
                    state={state}
                    coordinates={coordinates}
                    radius={getMarkerSize(state)}
                    fillColor={getCategoryColor(state)}
                    onClick={() => handleStateClick(state)}
                    isSelected={selectedState?.id === state.id}
                    animationDelay={index * 100}
                  />
                );
              })}
            </MapContainer>
          </div>
        </div>
        
        <div className="map-sidebar">
          <CategoryStats 
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
          />
          <MapLegend />
          
          {selectedState && (
            <div className="state-details">
              <h3>State Details: {selectedState.name}</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="label">Districts:</span>
                  <span className="value">{selectedState.districts}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Assessment Units:</span>
                  <span className="value">{selectedState.assessmentUnits}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Annual Rainfall:</span>
                  <span className="value">{selectedState.rainfall} mm</span>
                </div>
                <div className="detail-item">
                  <span className="label">Recharge:</span>
                  <span className="value">{selectedState.recharge} BCM</span>
                </div>
                <div className="detail-item">
                  <span className="label">Extraction:</span>
                  <span className="value">{selectedState.extraction} BCM</span>
                </div>
                <div className="detail-item">
                  <span className="label">Resources:</span>
                  <span className="value">{selectedState.resources} BCM</span>
                </div>
              </div>
              
              <div className="state-categories">
                <h4>Category Breakdown</h4>
                <div className="category-breakdown">
                  <div className="breakdown-item">
                    <div className="breakdown-color" style={{ backgroundColor: assessmentCategories.safe.color }}></div>
                    <span className="breakdown-label">Safe:</span>
                    <span className="breakdown-value">{selectedState.categories.safe} units</span>
                  </div>
                  <div className="breakdown-item">
                    <div className="breakdown-color" style={{ backgroundColor: assessmentCategories.semiCritical.color }}></div>
                    <span className="breakdown-label">Semi-Critical:</span>
                    <span className="breakdown-value">{selectedState.categories.semiCritical} units</span>
                  </div>
                  <div className="breakdown-item">
                    <div className="breakdown-color" style={{ backgroundColor: assessmentCategories.critical.color }}></div>
                    <span className="breakdown-label">Critical:</span>
                    <span className="breakdown-value">{selectedState.categories.critical} units</span>
                  </div>
                  <div className="breakdown-item">
                    <div className="breakdown-color" style={{ backgroundColor: assessmentCategories.overExploited.color }}></div>
                    <span className="breakdown-label">Over-Exploited:</span>
                    <span className="breakdown-value">{selectedState.categories.overExploited} units</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GISView;
