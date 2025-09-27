import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowUp
} from 'react-icons/fa';
import './ModernFooter.css';

const ModernFooter = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Team', path: '/team' },
    { name: 'Contact', path: '/contact' }
  ];

  const services = [
    { name: 'GIS Data Explorer', path: '/services/gis-explorer' },
    { name: 'Water Resource Analysis', path: '/services/analysis' },
    { name: 'Groundwater Monitoring', path: '/services/monitoring' },
    { name: 'Data Visualization', path: '/services/visualization' }
  ];

  const resources = [
    { name: 'Documentation', path: '/resources/docs' },
    { name: 'API Reference', path: '/resources/api' },
    { name: 'Training Materials', path: '/resources/training' },
    { name: 'Research Papers', path: '/resources/research' }
  ];

  const legal = [
    { name: 'Privacy Policy', path: '/legal/privacy' },
    { name: 'Terms of Service', path: '/legal/terms' },
    { name: 'Data Protection', path: '/legal/data-protection' },
    { name: 'Accessibility', path: '/legal/accessibility' }
  ];

  return (
    <footer className="modern-footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-section company-info">
              <div className="footer-logo">
                <div className="logo-icon">
                  <span className="logo-symbol">💧</span>
                </div>
                <div className="logo-text">
                  <h3 className="logo-title">INGRES</h3>
                  <p className="logo-subtitle">Water Resource Management</p>
                </div>
              </div>
              <p className="company-description">
                India's premier groundwater resource estimation system, providing 
                real-time data and advanced analytics for sustainable water management.
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <FaMapMarkerAlt className="contact-icon" />
                  <span>Central Ground Water Board, New Delhi</span>
                </div>
                <div className="contact-item">
                  <FaPhone className="contact-icon" />
                  <span>+91-11-2436-0000</span>
                </div>
                <div className="contact-item">
                  <FaEnvelope className="contact-icon" />
                  <span>info@ingres.gov.in</span>
                </div>
              </div>
              <div className="social-links">
                <a href="#" className="social-link" aria-label="Facebook">
                  <FaFacebookF />
                </a>
                <a href="#" className="social-link" aria-label="Twitter">
                  <FaTwitter />
                </a>
                <a href="#" className="social-link" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
                <a href="#" className="social-link" aria-label="YouTube">
                  <FaYoutube />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className="footer-link">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h4 className="footer-title">Our Services</h4>
              <ul className="footer-links">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link to={service.path} className="footer-link">
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="footer-section">
              <h4 className="footer-title">Resources</h4>
              <ul className="footer-links">
                {resources.map((resource, index) => (
                  <li key={index}>
                    <Link to={resource.path} className="footer-link">
                      {resource.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="footer-bottom-left">
              <p className="copyright">
                © 2024 INGRES - India Groundwater Resource Estimation System. 
                All rights reserved.
              </p>
              <div className="legal-links">
                {legal.map((item, index) => (
                  <React.Fragment key={index}>
                    <Link to={item.path} className="legal-link">
                      {item.name}
                    </Link>
                    {index < legal.length - 1 && <span className="separator">|</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="footer-bottom-right">
              <div className="government-info">
                <span className="gov-text">A Digital India Initiative</span>
                <span className="separator">|</span>
                <span className="ministry">Ministry of Jal Shakti</span>
              </div>
              <button 
                className="back-to-top"
                onClick={scrollToTop}
                aria-label="Back to top"
              >
                <FaArrowUp />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="newsletter-section">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h4 className="newsletter-title">Stay Updated</h4>
              <p className="newsletter-description">
                Get the latest updates on water resource management and INGRES platform features.
              </p>
            </div>
            <form className="newsletter-form">
              <div className="form-group">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-button">
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ModernFooter;
