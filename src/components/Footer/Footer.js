import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-section">
              <h3>INGRES GIS Portal</h3>
              <p>India Groundwater Resource Estimation System</p>
              <p>Comprehensive groundwater assessment and monitoring platform for sustainable water resource management across India.</p>
              <div className="footer-badges">
                <span className="badge">GEC-2015 Compliant</span>
                <span className="badge">Government Certified</span>
              </div>
            </div>
            
            <div className="footer-section">
              <h4>Government Links</h4>
              <ul>
                <li><a href="https://cgwb.gov.in" target="_blank" rel="noopener noreferrer">Central Ground Water Board</a></li>
                <li><a href="https://jalshakti-dowr.gov.in" target="_blank" rel="noopener noreferrer">Ministry of Jal Shakti</a></li>
                <li><a href="https://india.gov.in" target="_blank" rel="noopener noreferrer">Government of India</a></li>
                <li><a href="https://data.gov.in" target="_blank" rel="noopener noreferrer">Open Government Data</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Technical Resources</h4>
              <ul>
                <li><a href="#methodology">GEC-2015 Methodology</a></li>
                <li><a href="#data-standards">Data Standards</a></li>
                <li><a href="#api-documentation">API Documentation</a></li>
                <li><a href="#user-manual">User Manual</a></li>
                <li><a href="#training-materials">Training Materials</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Contact Information</h4>
              <div className="contact-info">
                <p><strong>Central Ground Water Board</strong></p>
                <p>Bhujal Bhawan, NH-IV, Faridabad - 121001</p>
                <p>Email: vasanth@gamil.com</p>
                <p>Phone: +91 9566859053</p>
                <p><strong>Technical Support:</strong></p>
                <p>Email: ingres-support@cgwb.gov.in</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-middle">
        <div className="container">
          <div className="partner-section">
            <h4>Development Partners</h4>
            <div className="partners">
              <div className="partner">
                <h5>Indian Institute of Technology Hyderabad</h5>
                <p>Technical Development & Research Partner</p>
              </div>
              <div className="partner">
                <h5>Vasanth </h5>
                <p>Benchend Technologies</p>
              </div>
              <div className="partner">
                <h5>State Ground Water Departments</h5>
                <p>Data Collection & Validation Partners</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 Central Ground Water Board, Government of India. All rights reserved.</p>
              <p>This portal is developed and maintained by CGWB in collaboration with IIT Hyderabad.</p>
            </div>
            <div className="footer-links">
              <a href="#privacy-policy">Privacy Policy</a>
              <a href="#terms-of-use">Terms of Use</a>
              <a href="#accessibility">Accessibility</a>
              <a href="#sitemap">Sitemap</a>
            </div>
          </div>
          
          <div className="disclaimer">
            <p><strong>Disclaimer:</strong> The data presented in this portal is based on the GEC-2015 methodology and represents the official groundwater assessment by the Central Ground Water Board. Users are advised to refer to the latest official publications for policy and regulatory decisions.</p>
          </div>
          
          <div className="last-updated">
            <p>Portal Last Updated: December 2024 | Data Last Updated: Assessment Year 2024-25</p>
            <p>Best viewed in Chrome, Firefox, Safari, Edge browsers | Screen Resolution: 1024x768 or higher</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
