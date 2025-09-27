import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaChartLine, 
  FaCalculator, 
  FaBrain, 
  FaFileAlt,
  FaCloudRain,
  FaArrowUp,
  FaRobot,
  FaCheckCircle,
  FaArrowLeft,
  FaPlay
} from 'react-icons/fa';
import AOS from 'aos';
import './ServiceDetail.css';

const WaterAnalysis = () => {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const features = [
    {
      icon: <FaArrowUp />,
      title: 'Trend Analysis',
      description: 'Advanced statistical analysis of long-term water resource trends, identifying patterns and anomalies in groundwater levels and rainfall data.'
    },
    {
      icon: <FaBrain />,
      title: 'Predictive Modeling',
      description: 'Machine learning algorithms that forecast future water availability, drought risks, and seasonal variations based on historical data.'
    },
    {
      icon: <FaCalculator />,
      title: 'Statistical Reports',
      description: 'Comprehensive statistical analysis including correlation studies, regression analysis, and significance testing for water resource data.'
    },
    {
      icon: <FaFileAlt />,
      title: 'Custom Reports',
      description: 'Automated generation of detailed reports with visualizations, insights, and recommendations tailored to specific requirements.'
    },
    {
      icon: <FaCloudRain />,
      title: 'Climate Analysis',
      description: 'Integration of climate data to understand the impact of weather patterns on water resources and long-term sustainability.'
    },
    {
      icon: <FaRobot />,
      title: 'AI-Powered Insights',
      description: 'Artificial intelligence algorithms that identify hidden patterns and provide actionable insights for water resource management.'
    }
  ];

  const capabilities = [
    'Time series analysis and forecasting',
    'Correlation and regression analysis',
    'Seasonal decomposition',
    'Anomaly detection',
    'Risk assessment modeling',
    'Water balance calculations',
    'Drought severity indexing',
    'Recharge rate estimation',
    'Aquifer vulnerability assessment',
    'Climate impact modeling'
  ];

  const analysisTypes = [
    {
      title: 'Groundwater Trend Analysis',
      description: 'Comprehensive analysis of groundwater level changes over time, identifying declining or recovering aquifers.',
      metrics: ['Water Table Depth', 'Recharge Rates', 'Extraction Volumes', 'Seasonal Variations']
    },
    {
      title: 'Rainfall Pattern Analysis',
      description: 'Detailed examination of precipitation patterns, intensity, and their correlation with groundwater recharge.',
      metrics: ['Annual Precipitation', 'Seasonal Distribution', 'Extreme Events', 'Drought Periods']
    },
    {
      title: 'Water Quality Assessment',
      description: 'Analysis of water quality parameters and their trends to ensure safe and sustainable water supply.',
      metrics: ['Chemical Parameters', 'Contamination Levels', 'Quality Trends', 'Health Indicators']
    }
  ];

  const reportTypes = [
    'Executive Summary Reports',
    'Technical Analysis Reports',
    'Trend Assessment Reports',
    'Risk Evaluation Reports',
    'Seasonal Monitoring Reports',
    'Comparative Analysis Reports',
    'Predictive Modeling Reports',
    'Policy Recommendation Reports'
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
              <FaChartLine />
            </div>
            <h1 className="hero-title">Water Resource Analysis</h1>
            <p className="hero-description">
              Advanced analytical services providing deep insights into water resource trends, 
              patterns, and future projections using cutting-edge statistical and machine learning techniques.
            </p>
            <div className="hero-buttons">
              <Link to="/neerai" className="btn btn-primary">
                <FaPlay /> Try NeerAI Analysis
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Request Analysis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Analysis Capabilities</h2>
            <p className="section-description">
              Comprehensive analytical tools for water resource professionals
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

      {/* Analysis Types Section */}
      <section className="use-cases-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Analysis Types</h2>
            <p className="section-description">
              Specialized analysis services for different aspects of water resource management
            </p>
          </div>
          
          <div className="use-cases-grid">
            {analysisTypes.map((analysis, index) => (
              <div 
                key={index} 
                className="use-case-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <h3 className="use-case-title">{analysis.title}</h3>
                <p className="use-case-description">{analysis.description}</p>
                <div className="use-case-benefits">
                  {analysis.metrics.map((metric, idx) => (
                    <span key={idx} className="benefit-tag">{metric}</span>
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
              <h2 className="section-title">Advanced Analytics</h2>
              <p className="section-description">
                Our water resource analysis platform combines traditional statistical methods 
                with modern machine learning techniques to provide comprehensive insights.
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
                <FaChartLine className="visual-icon" />
                <p>Advanced Analytics Dashboard</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specs */}
      <section className="tech-specs-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Technical Specifications</h2>
          </div>
          
          <div className="specs-grid">
            <div className="spec-category" data-aos="fade-up" data-aos-delay="100">
              <h3>Statistical Methods</h3>
              <ul>
                <li>Time series analysis (ARIMA, SARIMA)</li>
                <li>Regression analysis (Linear, Non-linear)</li>
                <li>Correlation analysis</li>
                <li>Principal component analysis</li>
                <li>Cluster analysis</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="200">
              <h3>Machine Learning</h3>
              <ul>
                <li>Neural networks</li>
                <li>Random forest algorithms</li>
                <li>Support vector machines</li>
                <li>Ensemble methods</li>
                <li>Deep learning models</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="300">
              <h3>Report Formats</h3>
              <ul>
                {reportTypes.map((report, index) => (
                  <li key={index}>{report}</li>
                ))}
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="400">
              <h3>Data Processing</h3>
              <ul>
                <li>Real-time data processing</li>
                <li>Batch processing capabilities</li>
                <li>Data quality assessment</li>
                <li>Missing data interpolation</li>
                <li>Outlier detection and handling</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="service-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Get Advanced Insights</h2>
            <p className="cta-description">
              Transform your water resource data into actionable insights with our 
              advanced analytical services and expert consultation.
            </p>
            <div className="cta-buttons">
              <Link to="/neerai" className="btn btn-primary">
                Start Analysis
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Consult Expert
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WaterAnalysis;
