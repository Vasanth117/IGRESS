import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaGps, FaCalendarAlt, FaFilter, FaSearch, FaChevronDown, FaChevronRight } from 'react-icons/fa';
import { MdLocationOn, MdMyLocation } from 'react-icons/md';
import Select from 'react-select';
import './LeftSidebar.css';

const LeftSidebar = ({ onLocationChange, onParameterChange, onFilterChange }) => {
  const [selectedCountry] = useState('India');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedBlock, setSelectedBlock] = useState('');
  const [selectedVillage, setSelectedVillage] = useState('');
  const [assessmentYear, setAssessmentYear] = useState('2024');
  const [assessmentPeriod, setAssessmentPeriod] = useState('annual');
  const [selectedComponents, setSelectedComponents] = useState([]);
  const [computationType, setComputationType] = useState('normal');
  const [categoryFilters, setCategoryFilters] = useState([]);
  const [coordinates, setCoordinates] = useState({ lat: '', lng: '' });
  const [expandedSections, setExpandedSections] = useState({
    location: true,
    assessment: true,
    components: true,
    computation: false,
    categories: false
  });

  // Sample data - in real app, this would come from API
  const states = [
    { value: 'andhra-pradesh', label: 'Andhra Pradesh' },
    { value: 'arunachal-pradesh', label: 'Arunachal Pradesh' },
    { value: 'assam', label: 'Assam' },
    { value: 'bihar', label: 'Bihar' },
    { value: 'chhattisgarh', label: 'Chhattisgarh' },
    { value: 'goa', label: 'Goa' },
    { value: 'gujarat', label: 'Gujarat' },
    { value: 'haryana', label: 'Haryana' },
    { value: 'himachal-pradesh', label: 'Himachal Pradesh' },
    { value: 'jharkhand', label: 'Jharkhand' },
    { value: 'karnataka', label: 'Karnataka' },
    { value: 'kerala', label: 'Kerala' },
    { value: 'madhya-pradesh', label: 'Madhya Pradesh' },
    { value: 'maharashtra', label: 'Maharashtra' },
    { value: 'manipur', label: 'Manipur' },
    { value: 'meghalaya', label: 'Meghalaya' },
    { value: 'mizoram', label: 'Mizoram' },
    { value: 'nagaland', label: 'Nagaland' },
    { value: 'odisha', label: 'Odisha' },
    { value: 'punjab', label: 'Punjab' },
    { value: 'rajasthan', label: 'Rajasthan' },
    { value: 'sikkim', label: 'Sikkim' },
    { value: 'tamil-nadu', label: 'Tamil Nadu' },
    { value: 'telangana', label: 'Telangana' },
    { value: 'tripura', label: 'Tripura' },
    { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
    { value: 'uttarakhand', label: 'Uttarakhand' },
    { value: 'west-bengal', label: 'West Bengal' },
    { value: 'delhi', label: 'Delhi' },
    { value: 'chandigarh', label: 'Chandigarh' },
    { value: 'puducherry', label: 'Puducherry' },
    { value: 'jammu-kashmir', label: 'Jammu & Kashmir' },
    { value: 'ladakh', label: 'Ladakh' },
    { value: 'andaman-nicobar', label: 'Andaman & Nicobar Islands' },
    { value: 'dadra-nagar-haveli', label: 'Dadra & Nagar Haveli' },
    { value: 'daman-diu', label: 'Daman & Diu' },
    { value: 'lakshadweep', label: 'Lakshadweep' }
  ];

  const assessmentYears = [];
  for (let year = 2024; year >= 2013; year--) {
    assessmentYears.push({ value: year.toString(), label: year.toString() });
  }

  const assessmentPeriods = [
    { value: 'annual', label: 'Annual Assessment' },
    { value: 'monsoon', label: 'Monsoon Season (June-September)' },
    { value: 'post-monsoon', label: 'Post-monsoon (October-January)' },
    { value: 'pre-monsoon', label: 'Pre-monsoon (February-May)' }
  ];

  const dataComponents = [
    { id: 'recharge', label: 'Annual Groundwater Recharge (MCM)', checked: true },
    { id: 'availability', label: 'Net Annual Groundwater Availability (MCM)', checked: true },
    { id: 'draft', label: 'Annual Groundwater Draft/Extraction (MCM)', checked: true },
    { id: 'development', label: 'Stage of Groundwater Development (%)', checked: true },
    { id: 'quality', label: 'Groundwater Quality Parameters', checked: false },
    { id: 'dynamic', label: 'Dynamic Groundwater Resources', checked: false },
    { id: 'static', label: 'Static Groundwater Resources', checked: false },
    { id: 'storage', label: 'In-Storage Groundwater', checked: false },
    { id: 'discharge', label: 'Natural Discharge', checked: false }
  ];

  const computationTypes = [
    { value: 'normal', label: 'Normal Computation (Standard Methodology)' },
    { value: 'advanced', label: 'Advanced Computation (Detailed Analysis)' },
    { value: 'simplified', label: 'Simplified Computation (Basic Overview)' },
    { value: 'custom', label: 'Custom Computation (User-defined Parameters)' }
  ];

  const categories = [
    { id: 'safe', label: 'Safe (<70% development)', color: '#28a745', checked: true },
    { id: 'semi-critical', label: 'Semi-Critical (70-90% development)', color: '#ffc107', checked: true },
    { id: 'critical', label: 'Critical (90-100% development)', color: '#fd7e14', checked: true },
    { id: 'over-exploited', label: 'Over-exploited (>100% development)', color: '#dc3545', checked: true },
    { id: 'saline', label: 'Saline groundwater areas', color: '#17a2b8', checked: false },
    { id: 'quality-affected', label: 'Quality-affected areas', color: '#6f42c1', checked: false },
    { id: 'no-data', label: 'No data/Insufficient data areas', color: '#6c757d', checked: false }
  ];

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleStateChange = (selectedOption) => {
    setSelectedState(selectedOption?.value || '');
    setSelectedDistrict('');
    setSelectedBlock('');
    setSelectedVillage('');
    if (onLocationChange) {
      onLocationChange({
        country: selectedCountry,
        state: selectedOption?.value || '',
        district: '',
        block: '',
        village: ''
      });
    }
  };

  const handleComponentChange = (componentId) => {
    const updatedComponents = selectedComponents.includes(componentId)
      ? selectedComponents.filter(id => id !== componentId)
      : [...selectedComponents, componentId];
    
    setSelectedComponents(updatedComponents);
    if (onParameterChange) {
      onParameterChange({
        year: assessmentYear,
        period: assessmentPeriod,
        components: updatedComponents,
        computation: computationType
      });
    }
  };

  const handleCategoryChange = (categoryId) => {
    const updatedCategories = categoryFilters.includes(categoryId)
      ? categoryFilters.filter(id => id !== categoryId)
      : [...categoryFilters, categoryId];
    
    setCategoryFilters(updatedCategories);
    if (onFilterChange) {
      onFilterChange(updatedCategories);
    }
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoordinates({
            lat: position.coords.latitude.toFixed(6),
            lng: position.coords.longitude.toFixed(6)
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Unable to get current location. Please check your browser settings.');
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
    }
  };

  useEffect(() => {
    // Initialize with default components
    const defaultComponents = dataComponents
      .filter(comp => comp.checked)
      .map(comp => comp.id);
    setSelectedComponents(defaultComponents);

    const defaultCategories = categories
      .filter(cat => cat.checked)
      .map(cat => cat.id);
    setCategoryFilters(defaultCategories);
  }, []);

  return (
    <div className="left-sidebar">
      <div className="sidebar-header">
        <h3>Data Explorer</h3>
        <p>Configure your groundwater data query</p>
      </div>

      {/* Location Hierarchy Selector */}
      <div className="sidebar-section">
        <div 
          className="section-header"
          onClick={() => toggleSection('location')}
        >
          <div className="section-title">
            <FaMapMarkerAlt className="section-icon" />
            <span>Location Hierarchy</span>
          </div>
          {expandedSections.location ? <FaChevronDown /> : <FaChevronRight />}
        </div>
        
        {expandedSections.location && (
          <div className="section-content">
            <div className="form-group">
              <label>Country</label>
              <input 
                type="text" 
                value={selectedCountry} 
                disabled 
                className="form-control disabled"
              />
            </div>

            <div className="form-group">
              <label>State/UT</label>
              <Select
                options={states}
                value={states.find(s => s.value === selectedState)}
                onChange={handleStateChange}
                placeholder="Select State/UT"
                isClearable
                className="react-select"
                classNamePrefix="react-select"
              />
            </div>

            <div className="form-group">
              <label>District</label>
              <Select
                options={[]} // Would be populated based on selected state
                value={null}
                onChange={() => {}}
                placeholder="Select District"
                isDisabled={!selectedState}
                isClearable
                className="react-select"
                classNamePrefix="react-select"
              />
            </div>

            <div className="form-group">
              <label>Block/Tehsil</label>
              <Select
                options={[]} // Would be populated based on selected district
                value={null}
                onChange={() => {}}
                placeholder="Select Block/Tehsil"
                isDisabled={!selectedDistrict}
                isClearable
                className="react-select"
                classNamePrefix="react-select"
              />
            </div>

            <div className="form-group">
              <label>Village/Town (Optional)</label>
              <Select
                options={[]} // Would be populated based on selected block
                value={null}
                onChange={() => {}}
                placeholder="Select Village/Town"
                isDisabled={!selectedBlock}
                isClearable
                className="react-select"
                classNamePrefix="react-select"
              />
            </div>

            <div className="location-actions">
              <button className="btn btn-outline" onClick={getCurrentLocation}>
                <MdMyLocation className="btn-icon" />
                Current Location
              </button>
              <button className="btn btn-outline">
                <FaMapMarkerAlt className="btn-icon" />
                Pin on Map
              </button>
            </div>

            <div className="coordinates-input">
              <label>Coordinates (Lat, Long)</label>
              <div className="coordinates-row">
                <input
                  type="number"
                  placeholder="Latitude"
                  value={coordinates.lat}
                  onChange={(e) => setCoordinates(prev => ({ ...prev, lat: e.target.value }))}
                  className="form-control coordinate-input"
                  step="0.000001"
                />
                <input
                  type="number"
                  placeholder="Longitude"
                  value={coordinates.lng}
                  onChange={(e) => setCoordinates(prev => ({ ...prev, lng: e.target.value }))}
                  className="form-control coordinate-input"
                  step="0.000001"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Assessment Parameters */}
      <div className="sidebar-section">
        <div 
          className="section-header"
          onClick={() => toggleSection('assessment')}
        >
          <div className="section-title">
            <FaCalendarAlt className="section-icon" />
            <span>Assessment Parameters</span>
          </div>
          {expandedSections.assessment ? <FaChevronDown /> : <FaChevronRight />}
        </div>
        
        {expandedSections.assessment && (
          <div className="section-content">
            <div className="form-group">
              <label>Assessment Year</label>
              <Select
                options={assessmentYears}
                value={assessmentYears.find(y => y.value === assessmentYear)}
                onChange={(option) => setAssessmentYear(option?.value || '2024')}
                className="react-select"
                classNamePrefix="react-select"
              />
            </div>

            <div className="form-group">
              <label>Assessment Period</label>
              <Select
                options={assessmentPeriods}
                value={assessmentPeriods.find(p => p.value === assessmentPeriod)}
                onChange={(option) => setAssessmentPeriod(option?.value || 'annual')}
                className="react-select"
                classNamePrefix="react-select"
              />
            </div>

            <div className="form-group">
              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Previous year comparison
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span className="checkmark"></span>
                  Multi-year trend analysis
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Data Components Selection */}
      <div className="sidebar-section">
        <div 
          className="section-header"
          onClick={() => toggleSection('components')}
        >
          <div className="section-title">
            <FaFilter className="section-icon" />
            <span>Data Components</span>
          </div>
          {expandedSections.components ? <FaChevronDown /> : <FaChevronRight />}
        </div>
        
        {expandedSections.components && (
          <div className="section-content">
            <div className="components-list">
              {dataComponents.map(component => (
                <label key={component.id} className="checkbox-label">
                  <input 
                    type="checkbox"
                    checked={selectedComponents.includes(component.id)}
                    onChange={() => handleComponentChange(component.id)}
                  />
                  <span className="checkmark"></span>
                  <span className="component-label">{component.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Computation Types */}
      <div className="sidebar-section">
        <div 
          className="section-header"
          onClick={() => toggleSection('computation')}
        >
          <div className="section-title">
            <FaSearch className="section-icon" />
            <span>Computation Types</span>
          </div>
          {expandedSections.computation ? <FaChevronDown /> : <FaChevronRight />}
        </div>
        
        {expandedSections.computation && (
          <div className="section-content">
            <div className="radio-group">
              {computationTypes.map(type => (
                <label key={type.value} className="radio-label">
                  <input 
                    type="radio"
                    name="computation"
                    value={type.value}
                    checked={computationType === type.value}
                    onChange={(e) => setComputationType(e.target.value)}
                  />
                  <span className="radio-mark"></span>
                  <span className="computation-label">{type.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Category Filters */}
      <div className="sidebar-section">
        <div 
          className="section-header"
          onClick={() => toggleSection('categories')}
        >
          <div className="section-title">
            <FaFilter className="section-icon" />
            <span>Category Filters</span>
          </div>
          {expandedSections.categories ? <FaChevronDown /> : <FaChevronRight />}
        </div>
        
        {expandedSections.categories && (
          <div className="section-content">
            <div className="categories-list">
              {categories.map(category => (
                <label key={category.id} className="checkbox-label category-item">
                  <input 
                    type="checkbox"
                    checked={categoryFilters.includes(category.id)}
                    onChange={() => handleCategoryChange(category.id)}
                  />
                  <span className="checkmark"></span>
                  <div className="category-info">
                    <div 
                      className="category-color" 
                      style={{ backgroundColor: category.color }}
                    ></div>
                    <span className="category-label">{category.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Apply Filters Button */}
      <div className="sidebar-footer">
        <button className="btn btn-primary btn-full">
          <FaSearch className="btn-icon" />
          Apply Filters & Search
        </button>
        <button className="btn btn-outline btn-full">
          Reset All Filters
        </button>
      </div>
    </div>
  );
};

export default LeftSidebar;
