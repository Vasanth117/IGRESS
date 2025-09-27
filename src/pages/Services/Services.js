import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaMapMarkedAlt, 
  FaChartLine, 
  FaEye, 
  FaDatabase,
  FaCloudRain,
  FaTint,
  FaLeaf,
  FaShieldAlt,
  FaUsers,
  FaCog,
  FaDownload,
  FaSearch,
  FaGlobe,
  FaMobile,
  FaRocket,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa';
import AOS from 'aos';
import './Services.css';

const Services = () => {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const mainServices = [
    {
      id: 'gis-explorer',
      icon: <FaMapMarkedAlt />,
      title: 'GIS Data Explorer',
      description: 'Interactive mapping and spatial analysis of groundwater resources across India',
      features: ['Real-time data visualization', 'Multi-layer mapping', 'Spatial analytics', 'Custom overlays'],
      link: '/services/gis-explorer'
    },
    {
      id: 'analysis',
      icon: <FaChartLine />,
      title: 'Water Resource Analysis',
      description: 'Comprehensive analysis and reporting of water resource data and trends',
      features: ['Trend analysis', 'Predictive modeling', 'Statistical reports', 'Data insights'],
      link: '/services/analysis'
    },
    {
      id: 'monitoring',
      icon: <FaEye />,
      title: 'Groundwater Monitoring',
      description: 'Real-time monitoring and alerting system for groundwater levels',
      features: ['24/7 monitoring', 'Alert systems', 'Threshold management', 'Historical tracking'],
      link: '/services/monitoring'
    },
    {
      id: 'visualization',
      icon: <FaDatabase />,
      title: 'Data Visualization',
      description: 'Advanced visualization tools for water resource data presentation',
      features: ['Interactive dashboards', 'Custom charts', 'Export capabilities', 'Mobile responsive'],
      link: '/services/visualization'
    }
  ];

  const additionalServices = [
    {
      icon: <FaCloudRain />,
      title: 'Rainfall Analytics',
      description: 'Comprehensive rainfall pattern analysis and forecasting services',
      features: ['Seasonal predictions', 'Climate modeling', 'Drought assessment']
    },
    {
      icon: <FaTint />,
      title: 'Water Quality Assessment',
      description: 'Water quality monitoring and contamination analysis services',
      features: ['Quality parameters', 'Contamination mapping', 'Health risk assessment']
    },
    {
      icon: <FaLeaf />,
      title: 'Environmental Impact',
      description: 'Environmental impact assessment for water resource projects',
      features: ['Impact modeling', 'Sustainability metrics', 'Conservation planning']
    },
    {
      icon: <FaShieldAlt />,
      title: 'Risk Management',
      description: 'Water resource risk assessment and mitigation strategies',
      features: ['Risk modeling', 'Mitigation planning', 'Emergency response']
    },
    {
      icon: <FaUsers />,
      title: 'Consultation Services',
      description: 'Expert consultation for water resource management projects',
      features: ['Technical expertise', 'Project planning', 'Implementation support']
    },
    {
      icon: <FaCog />,
      title: 'Custom Solutions',
      description: 'Tailored solutions for specific water resource challenges',
      features: ['Custom development', 'Integration services', 'Technical support']
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Data Collection',
      description: 'Comprehensive data gathering from multiple sources including satellites, ground stations, and IoT sensors.'
    },
    {
      step: '02',
      title: 'Analysis & Processing',
      description: 'Advanced analytics and machine learning algorithms process the collected data for insights.'
    },
    {
      step: '03',
      title: 'Visualization',
      description: 'Interactive dashboards and maps present the analyzed data in user-friendly formats.'
    },
    {
      step: '04',
      title: 'Reporting & Insights',
      description: 'Detailed reports and actionable insights delivered to stakeholders and decision-makers.'
    }
  ];

  const technologies = [
    { name: 'GIS Technology', icon: <FaGlobe /> },
    { name: 'Machine Learning', icon: <FaRocket /> },
    { name: 'Real-time Analytics', icon: <FaChartLine /> },
    { name: 'Mobile Apps', icon: <FaMobile /> },
    { name: 'Cloud Computing', icon: <FaDatabase /> },
    { name: 'IoT Integration', icon: <FaCog /> }
  ];

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <h1 className="hero-title">
              Our <span className="highlight">Services</span>
            </h1>
            <p className="hero-description">
              Comprehensive water resource management solutions powered by cutting-edge technology 
              and decades of expertise in groundwater analysis and environmental monitoring.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="stat-label">Projects Completed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50TB+</div>
                <div className="stat-label">Data Processed</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="main-services">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Core Services</h2>
            <p className="section-description">
              Our flagship services designed to meet all your water resource management needs
            </p>
          </div>
          
          <div className="services-grid">
            {mainServices.map((service, index) => (
              <div 
                key={service.id} 
                className="service-card main-service"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="service-icon">
                  {service.icon}
                </div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>
                        <FaCheckCircle className="check-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link to={service.link} className="service-link">
                    Learn More <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Our Process</h2>
            <p className="section-description">
              A systematic approach to water resource management and analysis
            </p>
          </div>
          
          <div className="process-timeline">
            {processSteps.map((step, index) => (
              <div 
                key={index} 
                className="process-step"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="step-number">{step.step}</div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="additional-services">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Additional Services</h2>
            <p className="section-description">
              Specialized services to complement our core offerings
            </p>
          </div>
          
          <div className="services-grid additional-grid">
            {additionalServices.map((service, index) => (
              <div 
                key={index} 
                className="service-card additional-service"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="service-icon">
                  {service.icon}
                </div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, idx) => (
                      <li key={idx}>
                        <FaCheckCircle className="check-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="technologies-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Technologies We Use</h2>
            <p className="section-description">
              Cutting-edge technologies powering our water resource solutions
            </p>
          </div>
          
          <div className="technologies-grid">
            {technologies.map((tech, index) => (
              <div 
                key={index} 
                className="tech-item"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="tech-icon">{tech.icon}</div>
                <div className="tech-name">{tech.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Let us help you manage your water resources more effectively with our 
              comprehensive suite of services and cutting-edge technology.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Contact Us Today
              </Link>
              <Link to="/neerai" className="btn btn-secondary">
                Try NeerAI <span className="water-emoji">💧</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
