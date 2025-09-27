import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaMapMarkedAlt, 
  FaChartLine, 
  FaDatabase, 
  FaUsers,
  FaArrowRight,
  FaPlay,
  FaCheckCircle,
  FaStar
} from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './Home.css';

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    });
  }, []);

  const features = [
    {
      icon: <FaMapMarkedAlt />,
      title: 'Advanced GIS Mapping',
      description: 'Interactive maps with real-time groundwater data visualization and analysis tools.',
      link: '/services/gis-explorer'
    },
    {
      icon: <FaChartLine />,
      title: 'Data Analytics',
      description: 'Comprehensive analytics and reporting for informed water resource management decisions.',
      link: '/services/analysis'
    },
    {
      icon: <FaDatabase />,
      title: 'Resource Database',
      description: 'Extensive database of groundwater resources across India with historical data.',
      link: '/services/monitoring'
    },
    {
      icon: <FaUsers />,
      title: 'Stakeholder Portal',
      description: 'Collaborative platform for government agencies, researchers, and water management professionals.',
      link: '/team'
    }
  ];

  const stats = [
    { number: '28', label: 'States Covered', suffix: '+' },
    { number: '500', label: 'Data Points', suffix: 'K+' },
    { number: '99.9', label: 'Uptime', suffix: '%' },
    { number: '24/7', label: 'Support', suffix: '' }
  ];

  const testimonials = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Hydrogeologist, CGWB',
      content: 'INGRES has revolutionized how we approach groundwater management. The real-time data and analytics have been invaluable.',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Water Resource Engineer',
      content: 'The user-friendly interface and comprehensive data make INGRES an essential tool for our daily operations.',
      rating: 5
    },
    {
      name: 'Prof. Amit Patel',
      role: 'IIT Hyderabad',
      content: 'An excellent platform that bridges the gap between research and practical water resource management.',
      rating: 5
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <div className="hero-text">
              <h1 className="hero-title">
                Empowering India's
                <span className="highlight"> Water Future</span>
              </h1>
              <p className="hero-description">
                INGRES is India's premier groundwater resource estimation system, 
                providing real-time data, advanced analytics, and comprehensive 
                mapping tools for sustainable water management.
              </p>
              <div className="hero-actions">
                <Link to="/services" className="cta-primary">
                  Explore Platform
                  <FaArrowRight className="cta-icon" />
                </Link>
                <button className="cta-secondary">
                  <FaPlay className="play-icon" />
                  Watch Demo
                </button>
              </div>
            </div>
            <div className="hero-visual" data-aos="fade-left" data-aos-delay="200">
              <div className="hero-image">
                <div className="floating-card" data-aos="float">
                  <div className="card-icon">💧</div>
                  <div className="card-content">
                    <h4>Real-time Monitoring</h4>
                    <p>Live groundwater data</p>
                  </div>
                </div>
                <div className="floating-card card-2" data-aos="float" data-aos-delay="100">
                  <div className="card-icon">📊</div>
                  <div className="card-content">
                    <h4>Advanced Analytics</h4>
                    <p>AI-powered insights</p>
                  </div>
                </div>
                <div className="floating-card card-3" data-aos="float" data-aos-delay="200">
                  <div className="card-icon">🗺️</div>
                  <div className="card-content">
                    <h4>Interactive Maps</h4>
                    <p>GIS visualization</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section" data-aos="fade-up">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item" data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="stat-number">
                  {stat.number}
                  <span className="stat-suffix">{stat.suffix}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Comprehensive Water Management Solutions</h2>
            <p className="section-description">
              Discover powerful tools and features designed to transform how India manages its groundwater resources.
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
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <Link to={feature.link} className="feature-link">
                  Learn More
                  <FaArrowRight className="link-icon" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview-section">
        <div className="container">
          <div className="about-preview-content">
            <div className="about-text" data-aos="fade-right">
              <h2 className="about-title">
                Leading India's Water Resource Revolution
              </h2>
              <p className="about-description">
                Developed in collaboration with IIT Hyderabad and the Central Ground Water Board, 
                INGRES represents the pinnacle of water resource management technology in India.
              </p>
              <ul className="about-highlights">
                <li data-aos="fade-up" data-aos-delay="100">
                  <FaCheckCircle className="check-icon" />
                  Government-backed initiative under Digital India
                </li>
                <li data-aos="fade-up" data-aos-delay="200">
                  <FaCheckCircle className="check-icon" />
                  Cutting-edge research from IIT Hyderabad
                </li>
                <li data-aos="fade-up" data-aos-delay="300">
                  <FaCheckCircle className="check-icon" />
                  Real-time data from 500+ monitoring stations
                </li>
                <li data-aos="fade-up" data-aos-delay="400">
                  <FaCheckCircle className="check-icon" />
                  AI-powered predictive analytics
                </li>
              </ul>
              <Link to="/about" className="about-cta">
                Learn Our Story
                <FaArrowRight className="cta-icon" />
              </Link>
            </div>
            <div className="about-visual" data-aos="fade-left">
              <div className="about-image">
                <div className="image-placeholder">
                  <span className="placeholder-icon">🏛️</span>
                  <p>Government Partnership</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Trusted by Water Management Professionals</h2>
            <p className="section-description">
              See what experts across India are saying about INGRES.
            </p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="testimonial-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="star-icon" />
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="author-info">
                    <h4 className="author-name">{testimonial.name}</h4>
                    <p className="author-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Ready to Transform Water Management?</h2>
            <p className="cta-description">
              Join thousands of professionals using INGRES to make data-driven decisions 
              for sustainable water resource management.
            </p>
            <div className="cta-actions">
              <Link to="/contact" className="cta-primary">
                Get Started Today
                <FaArrowRight className="cta-icon" />
              </Link>
              <Link to="/services" className="cta-secondary">
                Explore Features
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
