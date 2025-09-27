import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaEye, 
  FaBell, 
  FaClock, 
  FaShieldAlt,
  FaSatellite,
  FaWifi,
  FaCloud,
  FaCheckCircle,
  FaArrowLeft,
  FaPlay
} from 'react-icons/fa';
import AOS from 'aos';
import './ServiceDetail.css';

const GroundwaterMonitoring = () => {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const features = [
    {
      icon: <FaClock />,
      title: '24/7 Real-time Monitoring',
      description: 'Continuous monitoring of groundwater levels, quality parameters, and environmental conditions with instant data updates.'
    },
    {
      icon: <FaBell />,
      title: 'Smart Alert System',
      description: 'Intelligent alerting system that notifies stakeholders of critical changes, threshold breaches, and emergency situations.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Threshold Management',
      description: 'Customizable threshold settings for different parameters with automated responses and escalation procedures.'
    },
    {
      icon: <FaSatellite />,
      title: 'Remote Sensing Integration',
      description: 'Integration with satellite data and remote sensing technologies for comprehensive area coverage and validation.'
    },
    {
      icon: <FaWifi />,
      title: 'IoT Sensor Networks',
      description: 'Advanced IoT sensor deployment for real-time data collection from multiple monitoring points across regions.'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud-based Platform',
      description: 'Secure cloud infrastructure ensuring data accessibility, backup, and seamless collaboration across teams.'
    }
  ];

  const capabilities = [
    'Real-time water level monitoring',
    'Water quality parameter tracking',
    'Automated data logging',
    'Multi-parameter sensor integration',
    'Remote station management',
    'Data validation and quality control',
    'Historical data archiving',
    'Trend analysis and reporting',
    'Emergency response protocols',
    'Mobile field data collection'
  ];

  const monitoringParameters = [
    {
      category: 'Water Level Parameters',
      parameters: ['Static Water Level', 'Dynamic Water Level', 'Drawdown', 'Recovery Rate', 'Seasonal Variations']
    },
    {
      category: 'Water Quality Parameters',
      parameters: ['pH Levels', 'Electrical Conductivity', 'Total Dissolved Solids', 'Temperature', 'Turbidity']
    },
    {
      category: 'Environmental Parameters',
      parameters: ['Rainfall', 'Temperature', 'Humidity', 'Barometric Pressure', 'Soil Moisture']
    }
  ];

  const alertTypes = [
    {
      type: 'Critical Alerts',
      description: 'Immediate notifications for emergency situations requiring urgent action',
      examples: ['Rapid water level decline', 'Contamination detection', 'Equipment failure']
    },
    {
      type: 'Warning Alerts',
      description: 'Important notifications for conditions that require attention',
      examples: ['Threshold breaches', 'Unusual trends', 'Maintenance due']
    },
    {
      type: 'Information Alerts',
      description: 'Regular updates and status notifications for routine monitoring',
      examples: ['Daily reports', 'System status', 'Data summaries']
    }
  ];

  return (
    <div className="service-detail-page">
      {/* Navigation */}
      <div className="service-nav">
        <div className="container">
          <Link to="/services" className="back-link">
            <FaArrowLeft /> Back to Services
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="service-hero">
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <div className="service-icon-large">
              <FaEye />
            </div>
            <h1 className="hero-title">Groundwater Monitoring</h1>
            <p className="hero-description">
              Comprehensive real-time monitoring system for groundwater resources with advanced 
              sensor networks, intelligent alerts, and continuous data collection across India.
            </p>
            <div className="hero-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                <FaPlay /> View Live Data
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Setup Monitoring
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Monitoring Features</h2>
            <p className="section-description">
              Advanced monitoring capabilities for comprehensive groundwater management
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="feature-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <div className="feature-content">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monitoring Parameters Section */}
      <section className="use-cases-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Monitoring Parameters</h2>
            <p className="section-description">
              Comprehensive parameter monitoring for complete groundwater assessment
            </p>
          </div>
          
          <div className="use-cases-grid">
            {monitoringParameters.map((param, index) => (
              <div 
                key={index} 
                className="use-case-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <h3 className="use-case-title">{param.category}</h3>
                <p className="use-case-description">
                  Continuous monitoring and analysis of key {param.category.toLowerCase()} 
                  to ensure comprehensive groundwater assessment.
                </p>
                <div className="use-case-benefits">
                  {param.parameters.map((parameter, idx) => (
                    <span key={idx} className="benefit-tag">{parameter}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="capabilities-section">
        <div className="container">
          <div className="capabilities-content">
            <div className="capabilities-text" data-aos="fade-right">
              <h2 className="section-title">System Capabilities</h2>
              <p className="section-description">
                Our groundwater monitoring system provides comprehensive coverage with 
                advanced sensor technology and intelligent data processing capabilities.
              </p>
              <div className="capabilities-list">
                {capabilities.map((capability, index) => (
                  <div key={index} className="capability-item">
                    <FaCheckCircle className="check-icon" />
                    <span>{capability}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="capabilities-visual" data-aos="fade-left">
              <div className="visual-placeholder">
                <FaEye className="visual-icon" />
                <p>Real-time Monitoring Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Alert System Section */}
      <section className="tech-specs-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Alert System</h2>
            <p className="section-description">
              Intelligent alert system with multiple notification levels and automated responses
            </p>
          </div>
          
          <div className="specs-grid">
            {alertTypes.map((alert, index) => (
              <div 
                key={index} 
                className="spec-category"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <h3>{alert.type}</h3>
                <p style={{marginBottom: '1rem', color: '#6b7280'}}>{alert.description}</p>
                <ul>
                  {alert.examples.map((example, idx) => (
                    <li key={idx}>{example}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="tech-specs-section" style={{background: '#f8fafc'}}>
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Technical Specifications</h2>
          </div>
          
          <div className="specs-grid">
            <div className="spec-category" data-aos="fade-up" data-aos-delay="100">
              <h3>Sensor Technology</h3>
              <ul>
                <li>Pressure transducers</li>
                <li>Water quality probes</li>
                <li>Weather stations</li>
                <li>Soil moisture sensors</li>
                <li>Flow measurement devices</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="200">
              <h3>Communication</h3>
              <ul>
                <li>GSM/4G connectivity</li>
                <li>Satellite communication</li>
                <li>LoRaWAN networks</li>
                <li>WiFi connectivity</li>
                <li>Radio frequency (RF)</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="300">
              <h3>Data Management</h3>
              <ul>
                <li>Real-time data streaming</li>
                <li>Automated data validation</li>
                <li>Cloud data storage</li>
                <li>Data backup and recovery</li>
                <li>API integration</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="400">
              <h3>Power Systems</h3>
              <ul>
                <li>Solar power systems</li>
                <li>Battery backup</li>
                <li>Low power consumption</li>
                <li>Power management</li>
                <li>Remote power monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="service-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Start Monitoring Today</h2>
            <p className="cta-description">
              Implement comprehensive groundwater monitoring for your region with our 
              advanced sensor networks and real-time data analysis platform.
            </p>
            <div className="cta-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                View Live Data
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Setup Monitoring
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GroundwaterMonitoring;
