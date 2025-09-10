import React, { useState, useEffect } from 'react';
import { stateData } from '../../data/sampleData';
import './AdvancedSearch.css';

const AdvancedSearch = ({ onFilterChange, onStateSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    minRainfall: '',
    maxRainfall: '',
    minRecharge: '',
    maxRecharge: '',
    minExtraction: '',
    maxExtraction: '',
    category: 'all',
    minAssessmentUnits: '',
    maxAssessmentUnits: ''
  });
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (searchTerm.length > 0) {
      const filtered = stateData.filter(state =>
        state.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state.id.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchTerm]);

  useEffect(() => {
    const filteredStates = stateData.filter(state => {
      const matchesSearch = !searchTerm || 
        state.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesRainfall = (!filters.minRainfall || state.rainfall >= parseFloat(filters.minRainfall)) &&
        (!filters.maxRainfall || state.rainfall <= parseFloat(filters.maxRainfall));
      
      const matchesRecharge = (!filters.minRecharge || state.recharge >= parseFloat(filters.minRecharge)) &&
        (!filters.maxRecharge || state.recharge <= parseFloat(filters.maxRecharge));
      
      const matchesExtraction = (!filters.minExtraction || state.extraction >= parseFloat(filters.minExtraction)) &&
        (!filters.maxExtraction || state.extraction <= parseFloat(filters.maxExtraction));
      
      const matchesAssessmentUnits = (!filters.minAssessmentUnits || state.assessmentUnits >= parseInt(filters.minAssessmentUnits)) &&
        (!filters.maxAssessmentUnits || state.assessmentUnits <= parseInt(filters.maxAssessmentUnits));
      
      const matchesCategory = filters.category === 'all' || getDominantCategory(state) === filters.category;

      return matchesSearch && matchesRainfall && matchesRecharge && 
             matchesExtraction && matchesAssessmentUnits && matchesCategory;
    });

    onFilterChange(filteredStates);
  }, [searchTerm, filters, onFilterChange]);

  const getDominantCategory = (state) => {
    const categories = state.categories;
    const max = Math.max(categories.safe, categories.semiCritical, categories.critical, categories.overExploited);
    
    if (max === categories.overExploited) return 'overExploited';
    if (max === categories.critical) return 'critical';
    if (max === categories.semiCritical) return 'semiCritical';
    return 'safe';
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSuggestionClick = (state) => {
    setSearchTerm(state.name);
    setShowSuggestions(false);
    onStateSelect(state);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({
      minRainfall: '',
      maxRainfall: '',
      minRecharge: '',
      maxRecharge: '',
      minExtraction: '',
      maxExtraction: '',
      category: 'all',
      minAssessmentUnits: '',
      maxAssessmentUnits: ''
    });
  };

  return (
    <div className="advanced-search animate-fade-in-up">
      <div className="search-header">
        <div className="search-input-container">
          <input
            type="text"
            placeholder="Search states..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input animate-glow"
          />
          <div className="search-icon">🔍</div>
          
          {showSuggestions && suggestions.length > 0 && (
            <div className="suggestions-dropdown animate-fade-in-up">
              {suggestions.map((state, index) => (
                <div
                  key={state.id}
                  className="suggestion-item hover-lift"
                  onClick={() => handleSuggestionClick(state)}
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <span className="state-name">{state.name}</span>
                  <span className="state-code">({state.id})</span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <button
          className={`filter-toggle hover-scale ${isExpanded ? 'active' : ''}`}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="filter-icon animate-pulse">⚙️</span>
          Advanced Filters
        </button>
      </div>

      {isExpanded && (
        <div className="filters-panel animate-fade-in-up">
          <div className="filters-grid">
            <div className="filter-group animate-fade-in-left" style={{animationDelay: '0.1s'}}>
              <label>Rainfall (mm)</label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minRainfall}
                  onChange={(e) => handleFilterChange('minRainfall', e.target.value)}
                  className="range-input"
                />
                <span className="range-separator">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxRainfall}
                  onChange={(e) => handleFilterChange('maxRainfall', e.target.value)}
                  className="range-input"
                />
              </div>
            </div>

            <div className="filter-group animate-fade-in-left" style={{animationDelay: '0.2s'}}>
              <label>Recharge (BCM)</label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minRecharge}
                  onChange={(e) => handleFilterChange('minRecharge', e.target.value)}
                  className="range-input"
                />
                <span className="range-separator">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxRecharge}
                  onChange={(e) => handleFilterChange('maxRecharge', e.target.value)}
                  className="range-input"
                />
              </div>
            </div>

            <div className="filter-group animate-fade-in-left" style={{animationDelay: '0.3s'}}>
              <label>Extraction (BCM)</label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minExtraction}
                  onChange={(e) => handleFilterChange('minExtraction', e.target.value)}
                  className="range-input"
                />
                <span className="range-separator">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxExtraction}
                  onChange={(e) => handleFilterChange('maxExtraction', e.target.value)}
                  className="range-input"
                />
              </div>
            </div>

            <div className="filter-group animate-fade-in-left" style={{animationDelay: '0.4s'}}>
              <label>Assessment Units</label>
              <div className="range-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minAssessmentUnits}
                  onChange={(e) => handleFilterChange('minAssessmentUnits', e.target.value)}
                  className="range-input"
                />
                <span className="range-separator">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxAssessmentUnits}
                  onChange={(e) => handleFilterChange('maxAssessmentUnits', e.target.value)}
                  className="range-input"
                />
              </div>
            </div>

            <div className="filter-group animate-fade-in-right" style={{animationDelay: '0.5s'}}>
              <label>Dominant Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="category-select hover-glow"
              >
                <option value="all">All Categories</option>
                <option value="safe">Safe</option>
                <option value="semiCritical">Semi-Critical</option>
                <option value="critical">Critical</option>
                <option value="overExploited">Over-Exploited</option>
              </select>
            </div>

            <div className="filter-actions animate-fade-in-right" style={{animationDelay: '0.6s'}}>
              <button
                onClick={clearFilters}
                className="clear-button hover-lift"
              >
                <span className="button-icon">🗑️</span>
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedSearch;
