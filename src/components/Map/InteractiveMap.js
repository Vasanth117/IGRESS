import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON, ScaleControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FaExpand, FaLayerGroup, FaRedo, FaCompress, FaMap, FaSatellite, FaRuler } from 'react-icons/fa';
import { MdMyLocation, MdGridOn } from 'react-icons/md';
import './InteractiveMap.css';

const InteractiveMap = ({ 
  selectedLocation, 
  onLocationSelect, 
  mapData, 
  selectedCategories,
  onMapDataUpdate 
}) => {
  const mapRef = useRef();
  const [currentZoom, setCurrentZoom] = useState(5);
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]); // Center of India
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentBaseLayer, setCurrentBaseLayer] = useState('streets');
  const [showGrid, setShowGrid] = useState(false);
  const [showBoundaries, setShowBoundaries] = useState(true);
  const [showRivers, setShowRivers] = useState(false);
  const [showCities, setShowCities] = useState(true);

  // Color coding system for groundwater development stages
  const getRegionColor = (developmentStage, category) => {
    if (!developmentStage) return '#6c757d'; // No data - grey
    
    const stage = parseFloat(developmentStage);
    
    switch (category) {
      case 'safe':
        return stage < 70 ? '#28a745' : '#6c757d';
      case 'semi-critical':
        return stage >= 70 && stage < 90 ? '#ffc107' : '#6c757d';
      case 'critical':
        return stage >= 90 && stage < 100 ? '#fd7e14' : '#6c757d';
      case 'over-exploited':
        return stage >= 100 ? '#dc3545' : '#6c757d';
      case 'saline':
        return '#17a2b8';
      case 'quality-affected':
        return '#6f42c1';
      default:
        if (stage < 70) return '#28a745';
        if (stage < 90) return '#ffc107';
        if (stage < 100) return '#fd7e14';
        return '#dc3545';
    }
  };

  // Base layer configurations
  const baseLayers = {
    streets: {
      url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '© OpenStreetMap contributors'
    },
    satellite: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      attribution: '© Esri'
    },
    terrain: {
      url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      attribution: '© OpenTopoMap contributors'
    }
  };

  // Sample GeoJSON data structure (in real app, this would come from API)
  const sampleGeoData = {
    "type": "FeatureCollection",
    "crs": { "type": "name", "properties": { "name": "urn:ogc:def:crs:OGC:1.3:CRS84" } },
    "features": [
      {
        "type": "Feature",
        "properties": {
          "name": "Punjab",
          "state_code": "PB",
          "development_stage": 165.2,
          "category": "over-exploited",
          "recharge": 23.78,
          "availability": 20.35,
          "draft": 33.65,
          "population": 27743338
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [74.0, 32.0], [76.5, 32.0], [76.5, 30.5], [74.0, 30.5], [74.0, 32.0]
          ]]
        }
      },
      {
        "type": "Feature",
        "properties": {
          "name": "Rajasthan",
          "state_code": "RJ",
          "development_stage": 137.8,
          "category": "over-exploited",
          "recharge": 11.82,
          "availability": 10.11,
          "draft": 13.93,
          "population": 68548437
        },
        "geometry": {
          "type": "Polygon",
          "coordinates": [[
            [69.5, 30.0], [78.0, 30.0], [78.0, 23.0], [69.5, 23.0], [69.5, 30.0]
          ]]
        }
      }
    ]
  };

  // Style function for GeoJSON features
  const getFeatureStyle = (feature) => {
    const category = feature.properties.category;
    const developmentStage = feature.properties.development_stage;
    
    return {
      fillColor: getRegionColor(developmentStage, category),
      weight: 2,
      opacity: 1,
      color: '#333',
      dashArray: '',
      fillOpacity: 0.7
    };
  };

  // Handle feature interactions
  const onEachFeature = (feature, layer) => {
    layer.on({
      mouseover: (e) => {
        const layer = e.target;
        layer.setStyle({
          weight: 3,
          color: '#007bff',
          dashArray: '',
          fillOpacity: 0.8
        });
        
        // Show popup with quick info - simplified for now
        if (feature.properties.name) {
          console.log('Hovered:', feature.properties.name);
        }
      },
      mouseout: (e) => {
        const layer = e.target;
        layer.setStyle(getFeatureStyle(feature));
        if (mapRef.current) {
          mapRef.current.closePopup();
        }
      },
      click: (e) => {
        setSelectedRegion(feature.properties);
        if (onLocationSelect) {
          onLocationSelect(feature.properties);
        }
        
        // Zoom to feature bounds
        const bounds = layer.getBounds();
        if (mapRef.current) {
          mapRef.current.fitBounds(bounds);
        }
      },
      dblclick: (e) => {
        // Double click to zoom in further
        const bounds = layer.getBounds();
        if (mapRef.current) {
          mapRef.current.fitBounds(bounds, { maxZoom: 8 });
        }
      }
    });
    
    // Right-click context menu (simplified)
    layer.on('contextmenu', (e) => {
      e.originalEvent.preventDefault();
      console.log('Right-click menu for:', feature.properties.name);
      // Context menu functionality can be implemented with a custom popup
    });
  };

  // Map event handlers
  const handleZoomEnd = () => {
    if (mapRef.current) {
      setCurrentZoom(mapRef.current.getZoom());
    }
  };

  const handleMoveEnd = () => {
    if (mapRef.current) {
      const center = mapRef.current.getCenter();
      setMapCenter([center.lat, center.lng]);
    }
  };

  const resetView = () => {
    const defaultCenter = [20.5937, 78.9629];
    const defaultZoom = 5;
    setMapCenter(defaultCenter);
    setCurrentZoom(defaultZoom);
    if (mapRef.current) {
      mapRef.current.setView(defaultCenter, defaultZoom);
    }
  };

  const toggleFullscreen = () => {
    if (mapRef.current) {
      if (isFullscreen) {
        mapRef.current.getContainer().classList.remove('leaflet-fullscreen-on');
      } else {
        mapRef.current.getContainer().classList.add('leaflet-fullscreen-on');
      }
      setIsFullscreen(!isFullscreen);
    }
  };

  const changeBaseLayer = (layerType) => {
    setCurrentBaseLayer(layerType);
  };

  const toggleGrid = () => {
    setShowGrid(!showGrid);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          if (mapRef.current) {
            mapRef.current.setView([latitude, longitude], 10);
            
            // Add marker for current location
            const marker = L.marker([latitude, longitude])
              .bindPopup('Your Current Location');
            
            if (mapRef.current) {
              marker.addTo(mapRef.current).openPopup();
            }
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get current location');
        }
      );
    }
  };

  useEffect(() => {
    // Initialize map when component mounts
    const map = mapRef.current;
    if (map) {
      map.on('zoomend', handleZoomEnd);
      map.on('moveend', handleMoveEnd);
    }
    
    return () => {
      if (map) {
        map.off('zoomend', handleZoomEnd);
        map.off('moveend', handleMoveEnd);
      }
    };
  }, []);

  return (
    <div className="interactive-map-container">
      {/* Map Controls */}
      <div className="map-controls">
        <div className="control-group">
          <button 
            className="map-control-btn"
            onClick={resetView}
            title="Reset to Default View"
          >
            <FaRedo />
          </button>
          <button 
            className="map-control-btn"
            onClick={toggleFullscreen}
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <FaCompress /> : <FaExpand />}
          </button>
          <button 
            className="map-control-btn"
            onClick={getCurrentLocation}
            title="Current Location"
          >
            <MdMyLocation />
          </button>
        </div>

        <div className="control-group">
          <div className="base-layer-controls">
            <button 
              className={`map-control-btn ${currentBaseLayer === 'streets' ? 'active' : ''}`}
              onClick={() => changeBaseLayer('streets')}
              title="Street Map"
            >
              <FaMap />
            </button>
            <button 
              className={`map-control-btn ${currentBaseLayer === 'satellite' ? 'active' : ''}`}
              onClick={() => changeBaseLayer('satellite')}
              title="Satellite View"
            >
              <FaSatellite />
            </button>
            <button 
              className={`map-control-btn ${currentBaseLayer === 'terrain' ? 'active' : ''}`}
              onClick={() => changeBaseLayer('terrain')}
              title="Terrain View"
            >
              <FaLayerGroup />
            </button>
          </div>
        </div>

        <div className="control-group">
          <button 
            className={`map-control-btn ${showGrid ? 'active' : ''}`}
            onClick={toggleGrid}
            title="Toggle Grid"
          >
            <MdGridOn />
          </button>
          <button 
            className="map-control-btn"
            title="Measure Distance"
          >
            <FaRuler />
          </button>
        </div>
      </div>

      {/* Layer Controls */}
      <div className="layer-controls">
        <h4>Map Layers</h4>
        <div className="layer-toggles">
          <label className="layer-toggle">
            <input 
              type="checkbox" 
              checked={showBoundaries}
              onChange={(e) => setShowBoundaries(e.target.checked)}
            />
            <span>Administrative Boundaries</span>
          </label>
          <label className="layer-toggle">
            <input 
              type="checkbox" 
              checked={showRivers}
              onChange={(e) => setShowRivers(e.target.checked)}
            />
            <span>River Systems</span>
          </label>
          <label className="layer-toggle">
            <input 
              type="checkbox" 
              checked={showCities}
              onChange={(e) => setShowCities(e.target.checked)}
            />
            <span>Major Cities</span>
          </label>
        </div>
      </div>

      {/* Map Info Panel */}
      <div className="map-info-panel">
        <div className="map-coordinates">
          <span>Zoom: {currentZoom}</span>
          <span>Lat: {mapCenter[0].toFixed(4)}</span>
          <span>Lng: {mapCenter[1].toFixed(4)}</span>
        </div>
        <div className="map-scale">
          Scale: 1:{Math.round(591657527.591555 / Math.pow(2, currentZoom)).toLocaleString()}
        </div>
      </div>

      {/* Main Map */}
      <MapContainer
        center={mapCenter}
        zoom={currentZoom}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
        zoomControl={false}
        attributionControl={true}
        className={`main-map ${showGrid ? 'show-grid' : ''}`}
      >
        {/* Base Layer */}
        <TileLayer
          url={baseLayers[currentBaseLayer].url}
          attribution={baseLayers[currentBaseLayer].attribution}
        />

        {/* Custom controls would be added here */}
        
        {/* Scale Control */}
        <ScaleControl position="bottomleft" />

        {/* GeoJSON Data Layers */}
        {mapData && mapData.features && mapData.features.length > 0 && (
          <GeoJSON
            key="map-data-layer"
            data={mapData}
            style={getFeatureStyle}
            onEachFeature={onEachFeature}
            eventHandlers={{
              add: (e) => {
                console.log('Map data layer added', e);
              },
              error: (e) => {
                console.error('Error rendering map data:', e);
              }
            }}
          />
        )}

        {/* Sample Data for Demo - only render if no mapData is provided */}
        {(!mapData || !mapData.features || mapData.features.length === 0) && (
          <GeoJSON
            key="sample-data-layer"
            data={sampleGeoData}
            style={getFeatureStyle}
            onEachFeature={onEachFeature}
            eventHandlers={{
              add: (e) => {
                console.log('Sample data layer added', e);
              },
              error: (e) => {
                console.error('Error rendering sample data:', e);
              }
            }}
          />
        )}

        {/* Grid Overlay - disabled for now to prevent errors */}
        {/* {showGrid && (
          <TileLayer
            url="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
            opacity={0.3}
          />
        )} */}
      </MapContainer>

      {/* Selected Region Info */}
      {selectedRegion && (
        <div className="selected-region-info">
          <h4>{selectedRegion.name}</h4>
          <div className="region-stats">
            <div className="stat-item">
              <span className="stat-label">Development Stage:</span>
              <span className="stat-value">{selectedRegion.development_stage}%</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Category:</span>
              <span className={`stat-value category-${selectedRegion.category}`}>
                {selectedRegion.category}
              </span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Annual Recharge:</span>
              <span className="stat-value">{selectedRegion.recharge} MCM</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Annual Draft:</span>
              <span className="stat-value">{selectedRegion.draft} MCM</span>
            </div>
          </div>
          <button 
            className="close-info-btn"
            onClick={() => setSelectedRegion(null)}
          >
            
          </button>
        </div>
      )}
    </div>
  );
};

export default InteractiveMap;
