import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaMapMarkedAlt, 
  FaLayerGroup, 
  FaSearchLocation, 
  FaDownload,
  FaChartBar,
  FaMobile,
  FaCloud,
  FaCheckCircle,
  FaArrowLeft,
  FaPlay
} from 'react-icons/fa';
import AOS from 'aos';
import './ServiceDetail.css';

const GISExplorer = () => {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const features = [
    {
      icon: <FaLayerGroup />,
      title: 'Multi-Layer Mapping',
      description: 'Overlay multiple data layers including groundwater levels, rainfall patterns, geological formations, and administrative boundaries for comprehensive analysis.'
    },
    {
      icon: <FaSearchLocation />,
      title: 'Advanced Search & Filtering',
      description: 'Powerful search capabilities to find specific locations, filter data by parameters, and create custom queries for targeted analysis.'
    },
    {
      icon: <FaChartBar />,
      title: 'Real-time Analytics',
      description: 'Interactive charts and graphs that update in real-time, providing instant insights into water resource trends and patterns.'
    },
    {
      icon: <FaDownload />,
      title: 'Data Export',
      description: 'Export maps, data, and reports in various formats including PDF, CSV, KML, and high-resolution images for presentations and further analysis.'
    },
    {
      icon: <FaMobile />,
      title: 'Mobile Responsive',
      description: 'Fully responsive design that works seamlessly across desktop, tablet, and mobile devices for field work and remote access.'
    },
    {
      icon: <FaCloud />,
      title: 'Cloud Integration',
      description: 'Seamless integration with cloud services for data storage, backup, and collaborative access across teams and organizations.'
    }
  ];

  const capabilities = [
    'Interactive pan and zoom functionality',
    'Custom marker placement and annotation',
    'Time-series data visualization',
    'Spatial analysis tools',
    'Watershed delineation',
    'Contour generation',
    'Buffer zone analysis',
    'Overlay analysis',
    'Custom styling and symbology',
    'Print and export capabilities'
  ];

  const useCases = [
    {
      title: 'Government Agencies',
      description: 'Water resource departments use our GIS explorer for policy planning, resource allocation, and monitoring compliance with water usage regulations.',
      benefits: ['Policy Planning', 'Resource Allocation', 'Compliance Monitoring']
    },
    {
      title: 'Research Institutions',
      description: 'Universities and research centers leverage our platform for academic research, environmental studies, and climate change impact assessment.',
      benefits: ['Academic Research', 'Environmental Studies', 'Climate Analysis']
    },
    {
      title: 'Private Sector',
      description: 'Industries and consultancies use our tools for site selection, environmental impact assessment, and sustainable development planning.',
      benefits: ['Site Selection', 'Impact Assessment', 'Development Planning']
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
              <FaMapMarkedAlt />
            </div>
            <h1 className="hero-title">GIS Data Explorer</h1>
            <p className="hero-description">
              Powerful interactive mapping platform for comprehensive water resource visualization 
              and spatial analysis across India's groundwater systems.
            </p>
            <div className="hero-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                <FaPlay /> Launch Explorer
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Key Features</h2>
            <p className="section-description">
              Advanced GIS capabilities designed for water resource professionals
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

      {/* Capabilities Section */}
      <section className="capabilities-section">
        <div className="container">
          <div className="capabilities-content">
            <div className="capabilities-text" data-aos="fade-right">
              <h2 className="section-title">Platform Capabilities</h2>
              <p className="section-description">
                Our GIS Data Explorer provides comprehensive tools for spatial analysis 
                and water resource management with industry-leading capabilities.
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
                <FaMapMarkedAlt className="visual-icon" />
                <p>Interactive GIS Interface</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="use-cases-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Use Cases</h2>
            <p className="section-description">
              How different organizations leverage our GIS Data Explorer
            </p>
          </div>
          
          <div className="use-cases-grid">
            {useCases.map((useCase, index) => (
              <div 
                key={index} 
                className="use-case-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <h3 className="use-case-title">{useCase.title}</h3>
                <p className="use-case-description">{useCase.description}</p>
                <div className="use-case-benefits">
                  {useCase.benefits.map((benefit, idx) => (
                    <span key={idx} className="benefit-tag">{benefit}</span>
                  ))}
                </div>
              </div>
            ))}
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
              <h3>Data Sources</h3>
              <ul>
                <li>Satellite imagery (Landsat, Sentinel)</li>
                <li>Ground monitoring stations</li>
                <li>Government databases</li>
                <li>IoT sensor networks</li>
                <li>Historical records</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="200">
              <h3>Supported Formats</h3>
              <ul>
                <li>Shapefile (.shp)</li>
                <li>GeoJSON (.json)</li>
                <li>KML/KMZ (.kml/.kmz)</li>
                <li>GeoTIFF (.tif)</li>
                <li>CSV with coordinates</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="300">
              <h3>Analysis Tools</h3>
              <ul>
                <li>Spatial interpolation</li>
                <li>Watershed analysis</li>
                <li>Proximity analysis</li>
                <li>Statistical analysis</li>
                <li>Time series analysis</li>
              </ul>
            </div>
            <div className="spec-category" data-aos="fade-up" data-aos-delay="400">
              <h3>Security Features</h3>
              <ul>
                <li>Role-based access control</li>
                <li>Data encryption</li>
                <li>Audit logging</li>
                <li>Secure API endpoints</li>
                <li>Backup and recovery</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="service-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Ready to Explore?</h2>
            <p className="cta-description">
              Start using our GIS Data Explorer today and unlock powerful insights 
              into India's water resources.
            </p>
            <div className="cta-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                Launch Explorer
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GISExplorer;
