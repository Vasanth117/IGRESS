import React from 'react';
import './ViewSelector.css';

const ViewSelector = ({ activeView, onViewChange }) => {
  const views = [
    { id: 'gis', name: 'GIS View', icon: '🗺️', description: 'Interactive mapping interface' },
    { id: 'mis', name: 'MIS View', icon: '📊', description: 'Tabular data presentation' },
    { id: 'analysis', name: 'Analysis View', icon: '📈', description: 'Advanced analytical tools' }
  ];

  return (
    <div className="view-selector">
      {views.map(view => (
        <button
          key={view.id}
          className={`view-button hover-lift ${activeView === view.id ? 'active' : ''}`}
          onClick={() => onViewChange(view.id)}
        >
          <span className="view-icon animate-pulse">{view.icon}</span>
          <span>{view.name}</span>
        </button>
      ))}
    </div>
  );
};

export default ViewSelector;
