import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import MainDashboard from './components/Dashboard/MainDashboard';
import Footer from './components/Footer/Footer';
import ParticleBackground from './components/Animations/ParticleBackground';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <ParticleBackground />
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<MainDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
