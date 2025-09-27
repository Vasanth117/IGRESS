import React, { useState, useEffect } from 'react';
import ViewSelector from './ViewSelector';
import StatsDashboard from './StatsDashboard';
import GISView from '../Views/GISView';
import MISView from '../Views/MISView';
import AnalysisView from '../Views/AnalysisView';
import RealTimeSimulator from '../Animations/RealTimeSimulator';
import LeftSidebar from '../Sidebar/LeftSidebar';
import InteractiveMap from '../Map/InteractiveMap';
import RightPanel from '../RightPanel/RightPanel';
import MapLegend from '../Legend/MapLegend';
import { mapData as sampleMapData, stateData, assessmentCategories } from '../../data/sampleData';
import './MainDashboard.css';

const MainDashboard = ({ 
  onLocationChange, 
  onMapDataUpdate, 
  selectedLocation, 
  mapData 
}) => {
  const [activeView, setActiveView] = useState('gis');
  const [selectedYear, setSelectedYear] = useState('2024-25');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedBlock, setSelectedBlock] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [assessmentData, setAssessmentData] = useState(null);
  const [visibleLayers, setVisibleLayers] = useState({
    groundwater: true,
    rainfall: true,
    administrative: true,
    wells: false
  });
  const [currentColorScheme, setCurrentColorScheme] = useState('default');
  const [currentClassification, setCurrentClassification] = useState('quantile');
  const [selectedCategories, setSelectedCategories] = useState(['all']);

  useEffect(() => {
    // Initialize with sample data
    if (sampleMapData) {
      onMapDataUpdate?.(sampleMapData);
    }
  }, [onMapDataUpdate, sampleMapData]);

  const handleLocationHierarchyChange = (level, value) => {
    const locationData = {
      state: level === 'state' ? value : selectedState,
      district: level === 'district' ? value : selectedDistrict,
      block: level === 'block' ? value : selectedBlock,
      village: level === 'village' ? value : selectedVillage
    };

    switch (level) {
      case 'state':
        setSelectedState(value);
        setSelectedDistrict('');
        setSelectedBlock('');
        setSelectedVillage('');
        break;
      case 'district':
        setSelectedDistrict(value);
        setSelectedBlock('');
        setSelectedVillage('');
        break;
      case 'block':
        setSelectedBlock(value);
        setSelectedVillage('');
        break;
      case 'village':
        setSelectedVillage(value);
        break;
      default:
        break;
    }

    const location = {
      name: value,
      level: level,
      hierarchy: locationData,
      coordinates: [20.5937, 78.9629] // Default India center
    };

    onLocationChange?.(location);
    
    // Load assessment data for the selected location
    if (assessmentCategories) {
      setAssessmentData(assessmentCategories);
    }
  };

  const handleParameterChange = (parameter, value) => {
    if (parameter === 'year') {
      setSelectedYear(value);
    }
    // Handle other parameter changes
  };

  const handleFilterChange = (filters) => {
    setSelectedCategories(filters);
  };

  const handleMapLocationSelect = (location) => {
    onLocationChange?.(location);
    if (assessmentCategories) {
      setAssessmentData(assessmentCategories);
    }
  };

  const handleLayerToggle = (layerId, visible) => {
    setVisibleLayers(prev => ({
      ...prev,
      [layerId]: visible
    }));
  };

  const handleTransparencyChange = (layerId, transparency) => {
    // Handle layer transparency changes
    console.log('Transparency change:', layerId, transparency);
  };

  const handleColorSchemeChange = (scheme) => {
    setCurrentColorScheme(scheme);
  };

  const handleClassificationChange = (classification) => {
    setCurrentClassification(classification);
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'gis':
        return (
          <div className="gis-layout">
            <LeftSidebar
              onLocationChange={handleLocationHierarchyChange}
              onParameterChange={handleParameterChange}
              onFilterChange={handleFilterChange}
              selectedState={selectedState}
              selectedDistrict={selectedDistrict}
              selectedBlock={selectedBlock}
              selectedVillage={selectedVillage}
              selectedYear={selectedYear}
            />
            
            <div className="map-container">
              <InteractiveMap
                selectedLocation={selectedLocation}
                onLocationSelect={handleMapLocationSelect}
                mapData={mapData || sampleMapData}
                selectedCategories={selectedCategories}
                onMapDataUpdate={onMapDataUpdate}
                visibleLayers={visibleLayers}
                colorScheme={currentColorScheme}
                classification={currentClassification}
              />
              
              <MapLegend
                onLayerToggle={handleLayerToggle}
                onTransparencyChange={handleTransparencyChange}
                onColorSchemeChange={handleColorSchemeChange}
                onClassificationChange={handleClassificationChange}
                visibleLayers={visibleLayers}
                currentColorScheme={currentColorScheme}
                currentClassification={currentClassification}
              />
            </div>
            
            {selectedLocation && (
              <RightPanel
                selectedLocation={selectedLocation}
                assessmentData={assessmentData}
                onClose={() => onLocationChange?.(null)}
              />
            )}
          </div>
        );
      case 'mis':
        return <MISView selectedYear={selectedYear} />;
      case 'analysis':
        return <AnalysisView selectedYear={selectedYear} />;
      default:
        return (
          <div className="gis-layout">
            <LeftSidebar
              onLocationChange={handleLocationHierarchyChange}
              onParameterChange={handleParameterChange}
              onFilterChange={handleFilterChange}
            />
            <div className="map-container">
              <InteractiveMap
                selectedLocation={selectedLocation}
                onLocationSelect={handleMapLocationSelect}
                mapData={mapData || sampleMapData}
                selectedCategories={selectedCategories}
                onMapDataUpdate={onMapDataUpdate}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="main-dashboard">
      <div className="container">
        <div className="dashboard-header">
          <div className="header-content">
            <h1>INGRES Dashboard</h1>
            <p>Comprehensive Groundwater Resource Management System</p>
          </div>
          
          <div className="year-selector">
            <label htmlFor="year">Assessment Year:</label>
            <select 
              id="year"
              value={selectedYear} 
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="2024-25">2024-25</option>
              <option value="2023-24">2023-24</option>
              <option value="2022-23">2022-23</option>
            </select>
          </div>
        </div>

        <RealTimeSimulator />

        <ViewSelector 
          activeView={activeView} 
          onViewChange={setActiveView} 
        />

        <StatsDashboard selectedYear={selectedYear} />

        {renderActiveView()}
      </div>
    </div>
  );
};

export default MainDashboard;
