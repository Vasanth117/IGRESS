import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaDatabase, 
  FaChartPie, 
  FaChartBar, 
  FaChartLine,
  FaMap,
  FaMobile,
  FaDownload,
  FaPalette,
  FaCheckCircle,
  FaArrowLeft,
  FaPlay
} from 'react-icons/fa';
import AOS from 'aos';
import './ServiceDetail.css';

const DataVisualization = () => {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const features = [
    {
      icon: <FaChartBar />,
      title: 'Interactive Dashboards',
      description: 'Dynamic dashboards with real-time data updates, customizable widgets, and interactive elements for comprehensive data exploration.'
    },
    {
      icon: <FaChartLine />,
      title: 'Advanced Charts',
      description: 'Wide variety of chart types including time series, scatter plots, heat maps, and specialized water resource visualizations.'
    },
    {
      icon: <FaMap />,
      title: 'Geospatial Visualization',
      description: 'Interactive maps with layer overlays, spatial analysis tools, and geographic data representation for location-based insights.'
    },
    {
      icon: <FaDownload />,
      title: 'Export Capabilities',
      description: 'Export visualizations in multiple formats including PNG, PDF, SVG, and interactive HTML for presentations and reports.'
    },
    {
      icon: <FaMobile />,
      title: 'Mobile Responsive',
      description: 'Fully responsive design that adapts to all screen sizes, ensuring optimal viewing experience on any device.'
    },
    {
      icon: <FaPalette />,
      title: 'Custom Styling',
      description: 'Flexible styling options with custom color schemes, themes, and branding to match organizational requirements.'
    }
  ];

  const capabilities = [
    'Real-time data visualization',
    'Interactive filtering and drilling',
    'Custom dashboard creation',
    'Multi-dimensional data analysis',
    'Comparative visualizations',
    'Trend and pattern identification',
    'Automated report generation',
    'Collaborative sharing features',
    'API integration support',
    'White-label solutions'
  ];

  const chartTypes = [
    {
      category: 'Statistical Charts',
      types: ['Bar Charts', 'Line Graphs', 'Scatter Plots', 'Box Plots', 'Histograms', 'Pie Charts']
    },
    {
      category: 'Time Series',
      types: ['Trend Lines', 'Seasonal Decomposition', 'Moving Averages', 'Forecasting Charts', 'Comparative Time Series']
    },
    {
      category: 'Geospatial',
      types: ['Choropleth Maps', 'Heat Maps', 'Point Maps', 'Flow Maps', 'Isoline Maps', '3D Terrain']
    },
    {
      category: 'Specialized',
      types: ['Water Level Profiles', 'Aquifer Cross-sections', 'Rainfall Distribution', 'Quality Parameter Maps']
    }
  ];

  const dashboardFeatures = [
    {
      feature: 'Real-time Updates',
      description: 'Automatic data refresh with configurable intervals',
      icon: <FaChartLine />
    },
    {
      feature: 'Custom Widgets',
      description: 'Drag-and-drop widget creation and arrangement',
      icon: <FaChartBar />
    },
    {
      feature: 'Filter Controls',
      description: 'Interactive filters for data exploration',
      icon: <FaDatabase />
    },
    {
      feature: 'Alert Integration',
      description: 'Visual alerts and notifications display',
      icon: <FaChartPie />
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
              <FaDatabase />
            </div>
            <h1 className="hero-title">Data Visualization</h1>
            <p className="hero-description">
              Transform complex water resource data into clear, interactive visualizations 
              that drive informed decision-making and effective communication of insights.
            </p>
            <div className="hero-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                <FaPlay /> View Dashboards
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Custom Solution
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Visualization Features</h2>
            <p className="section-description">
              Comprehensive visualization tools for water resource data presentation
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

      {/* Chart Types Section */}
      <section className="use-cases-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Chart Types</h2>
            <p className="section-description">
              Comprehensive collection of chart types for every data visualization need
            </p>
          </div>
          
          <div className="use-cases-grid">
            {chartTypes.map((chart, index) => (
              <div 
                key={index} 
                className="use-case-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <h3 className="use-case-title">{chart.category}</h3>
                <p className="use-case-description">
                  Specialized {chart.category.toLowerCase()} designed for water resource 
                  data analysis and presentation.
                </p>
                <div className="use-case-benefits">
                  {chart.types.map((type, idx) => (
                    <span key={idx} className="benefit-tag">{type}</span>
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
              <h2 className="section-title">Platform Capabilities</h2>
              <p className="section-description">
                Our data visualization platform provides comprehensive tools for creating 
                compelling and informative water resource visualizations.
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
                <FaDatabase className="visual-icon" />
                <p>Interactive Visualization Platform</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Features */}
      <section className="tech-specs-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Dashboard Features</h2>
            <p className="section-description">
              Advanced dashboard capabilities for comprehensive data exploration
            </p>
          </div>
          
          <div className="specs-grid">
            {dashboardFeatures.map((feature, index) => (
              <div 
                key={index} 
                className="spec-category"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem'}}>
                  <div style={{fontSize: '1.5rem', color: '#3b82f6'}}>{feature.icon}</div>
                  <h3 style={{margin: 0}}>{feature.feature}</h3>
                </div>
                <p style={{color: '#6b7280', margin: 0}}>{feature.description}</p>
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
              <h3>Visualization Libraries</h3>
              <ul>
                <li>D3.js for custom visualizations</li>
                <li>Chart.js for standard charts</li>
                <li>Leaflet for mapping</li>
                <li>Plotly for scientific plots</li>
                <li>Three.js for 3D visualizations</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="200">
              <h3>Data Sources</h3>
              <ul>
                <li>Real-time APIs</li>
                <li>Database connections</li>
                <li>File uploads (CSV, JSON)</li>
                <li>Web services integration</li>
                <li>IoT sensor data</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="300">
              <h3>Export Formats</h3>
              <ul>
                <li>PNG/JPEG images</li>
                <li>PDF documents</li>
                <li>SVG vector graphics</li>
                <li>Interactive HTML</li>
                <li>PowerPoint slides</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="400">
              <h3>Integration</h3>
              <ul>
                <li>REST API endpoints</li>
                <li>Webhook support</li>
                <li>Embed code generation</li>
                <li>SSO authentication</li>
                <li>White-label options</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="service-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Visualize Your Data</h2>
            <p className="cta-description">
              Transform your water resource data into powerful visualizations that 
              communicate insights clearly and drive better decision-making.
            </p>
            <div className="cta-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                Explore Dashboards
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DataVisualization;
