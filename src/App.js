import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ModernHeader from './components/Header/ModernHeader';
import ModernFooter from './components/Footer/ModernFooter';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import NeerAI from './pages/NeerAI/NeerAI';
import Services from './pages/Services/Services';
import GISExplorer from './pages/Services/GISExplorer';
import WaterAnalysis from './pages/Services/WaterAnalysis';
import GroundwaterMonitoring from './pages/Services/GroundwaterMonitoring';
import DataVisualization from './pages/Services/DataVisualization';
import Projects from './pages/Projects/Projects';
import Gallery from './pages/Gallery/Gallery';
import Team from './pages/Team/Team';
import MainDashboard from './components/Dashboard/MainDashboard';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <ModernHeader />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/neerai" element={<NeerAI />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/gis-explorer" element={<GISExplorer />} />
            <Route path="/services/analysis" element={<WaterAnalysis />} />
            <Route path="/services/monitoring" element={<GroundwaterMonitoring />} />
            <Route path="/services/visualization" element={<DataVisualization />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/team" element={<Team />} />
            <Route path="/dashboard" element={<MainDashboard />} />
            {/* Legacy route for existing dashboard */}
          </Routes>
        </main>
        
        <ModernFooter />
      </div>
    </Router>
  );
}

export default App;
