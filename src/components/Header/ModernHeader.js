import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaInfoCircle, 
  FaCogs, 
  FaProjectDiagram, 
  FaImages, 
  FaUsers, 
  FaEnvelope,
  FaBars,
  FaTimes,
  FaChevronDown
} from 'react-icons/fa';
import './ModernHeader.css';

const ModernHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  // Navigation items following the site hierarchy
  const navItems = [
    { 
      name: 'Home', 
      path: '/', 
      icon: <FaHome />,
      exact: true
    },
    { 
      name: 'About', 
      path: '/about', 
      icon: <FaInfoCircle />
    },
    { 
      name: 'Services', 
      path: '/services', 
      icon: <FaCogs />,
      dropdown: [
        { name: 'GIS Data Explorer', path: '/services/gis-explorer' },
        { name: 'Water Resource Analysis', path: '/services/analysis' },
        { name: 'Groundwater Monitoring', path: '/services/monitoring' },
        { name: 'Data Visualization', path: '/services/visualization' }
      ]
    },
    { 
      name: 'NeerAI 💧', 
      path: '/neerai', 
      icon: <span style={{fontSize: '1.2em'}}>🤖</span>,
      isSpecial: true
    },
    { 
      name: 'Projects', 
      path: '/projects', 
      icon: <FaProjectDiagram />
    },
    { 
      name: 'Gallery', 
      path: '/gallery', 
      icon: <FaImages />
    },
    { 
      name: 'Team', 
      path: '/team', 
      icon: <FaUsers />
    },
    { 
      name: 'Contact', 
      path: '/contact', 
      icon: <FaEnvelope />
    }
  ];

  // Handle scroll effect for sticky header
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const isActiveLink = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`modern-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-section">
          <Link to="/" className="logo-link">
            <div className="logo-icon">
              <span className="logo-symbol">💧</span>
            </div>
            <div className="logo-text">
              <h1 className="logo-title">INGRES</h1>
              <p className="logo-subtitle">Water Resource Management</p>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <ul className="nav-list">
            {navItems.map((item, index) => (
              <li 
                key={item.name} 
                className={`nav-item ${item.dropdown ? 'has-dropdown' : ''}`}
                onMouseEnter={() => item.dropdown && setActiveDropdown(index)}
                onMouseLeave={() => item.dropdown && setActiveDropdown(null)}
              >
                <Link 
                  to={item.path}
                  className={`nav-link ${isActiveLink(item.path, item.exact) ? 'active' : ''} ${item.isSpecial ? 'nav-link-special' : ''}`}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                  {item.dropdown && <FaChevronDown className="dropdown-icon" />}
                </Link>
                
                {/* Dropdown Menu */}
                {item.dropdown && (
                  <div className={`dropdown-menu ${activeDropdown === index ? 'show' : ''}`}>
                    <ul className="dropdown-list">
                      {item.dropdown.map((dropdownItem) => (
                        <li key={dropdownItem.name} className="dropdown-item">
                          <Link 
                            to={dropdownItem.path}
                            className={`dropdown-link ${isActiveLink(dropdownItem.path) ? 'active' : ''}`}
                          >
                            {dropdownItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Button */}
        <div className="header-cta">
          <Link to="/contact" className="cta-button">
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={toggleMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-content">
          <ul className="mobile-nav-list">
            {navItems.map((item, index) => (
              <li key={item.name} className="mobile-nav-item">
                <Link 
                  to={item.path}
                  className={`mobile-nav-link ${isActiveLink(item.path, item.exact) ? 'active' : ''} ${item.isSpecial ? 'mobile-nav-link-special' : ''}`}
                  onClick={() => !item.dropdown && setIsMenuOpen(false)}
                >
                  <span className="mobile-nav-icon">{item.icon}</span>
                  <span className="mobile-nav-text">{item.name}</span>
                  {item.dropdown && (
                    <button 
                      className="mobile-dropdown-toggle"
                      onClick={(e) => {
                        e.preventDefault();
                        toggleDropdown(index);
                      }}
                    >
                      <FaChevronDown className={`dropdown-arrow ${activeDropdown === index ? 'rotated' : ''}`} />
                    </button>
                  )}
                </Link>
                
                {/* Mobile Dropdown */}
                {item.dropdown && (
                  <div className={`mobile-dropdown ${activeDropdown === index ? 'show' : ''}`}>
                    <ul className="mobile-dropdown-list">
                      {item.dropdown.map((dropdownItem) => (
                        <li key={dropdownItem.name} className="mobile-dropdown-item">
                          <Link 
                            to={dropdownItem.path}
                            className={`mobile-dropdown-link ${isActiveLink(dropdownItem.path) ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {dropdownItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
          
          {/* Mobile CTA */}
          <div className="mobile-cta">
            <Link 
              to="/contact" 
              className="mobile-cta-button"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default ModernHeader;
