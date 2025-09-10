import React, { useState } from 'react';
import ViewSelector from './ViewSelector';
import StatsDashboard from './StatsDashboard';
import GISView from '../Views/GISView';
import MISView from '../Views/MISView';
import AnalysisView from '../Views/AnalysisView';
import RealTimeSimulator from '../Animations/RealTimeSimulator';
import './MainDashboard.css';

const MainDashboard = () => {
  const [activeView, setActiveView] = useState('gis');
  const [selectedYear, setSelectedYear] = useState('2024-25');

  const renderActiveView = () => {
    switch (activeView) {
      case 'gis':
        return <GISView selectedYear={selectedYear} />;
      case 'mis':
        return <MISView selectedYear={selectedYear} />;
      case 'analysis':
        return <AnalysisView selectedYear={selectedYear} />;
      default:
        return <GISView selectedYear={selectedYear} />;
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
