import React, { useState, useEffect } from 'react';
import { FaFlag, FaUser, FaSignInAlt, FaBars, FaAccessibleIcon, FaPrint, FaQuestionCircle, FaPhone } from 'react-icons/fa';
import { MdLanguage, MdFontDownload, MdContrast, MdAccessibility } from 'react-icons/md';
// import { useTranslation } from 'react-i18next'; // Temporarily disabled
import './Header.css';

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [fontSize, setFontSize] = useState('medium');
  const [highContrast, setHighContrast] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // const { i18n } = useTranslation(); // Temporarily disabled

  const languages = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી' },
    { code: 'mr', name: 'Marathi', native: 'मराठी' },
    { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
    { code: 'bn', name: 'Bengali', native: 'বাংলা' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' }
  ];

  useEffect(() => {
    const controlHeader = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlHeader);
    return () => window.removeEventListener('scroll', controlHeader);
  }, [lastScrollY]);

  const handleLanguageChange = (langCode) => {
    setSelectedLanguage(langCode);
    // i18n.changeLanguage(langCode); // Temporarily disabled
  };

  const handleFontSizeChange = (size) => {
    setFontSize(size);
    document.documentElement.className = document.documentElement.className.replace(/font-size-\w+/g, '');
    document.documentElement.classList.add(`font-size-${size}`);
  };

  const toggleHighContrast = () => {
    setHighContrast(!highContrast);
    document.documentElement.classList.toggle('high-contrast');
  };

  const getCurrentDateTime = () => {
    return new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <header className={`ingres-header ${isVisible ? 'header-visible' : 'header-hidden'} ${highContrast ? 'high-contrast' : ''}`}>
      {/* Top Government Bar */}
      <div className="gov-bar">
        <div className="container">
          <div className="gov-bar-content">
            <div className="gov-left">
              <div className="gov-emblem">
                <img src="/assets/images/gov-emblem.png" alt="Government of India" className="emblem-img" />
                <span className="emblem-fallback">🏛️</span>
              </div>
              <div className="gov-info">
                <span className="gov-text">Government of India</span>
                <span className="separator">|</span>
                <span className="ministry">Ministry of Jal Shakti</span>
                <span className="separator">|</span>
                <span className="department">Department of Water Resources</span>
                <span className="separator">|</span>
                <span className="cgwb">Central Ground Water Board (CGWB)</span>
              </div>
            </div>
            <div className="gov-right">
              <div className="national-emblem">
                <span className="motto">सत्यमेव जयते</span>
                <FaFlag className="flag-icon" />
              </div>
              <div className="last-updated">
                <span>Last Updated: {getCurrentDateTime()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Control Panel */}
      <div className="control-panel">
        <div className="container">
          <div className="control-panel-content">
            <div className="control-left">
              {/* Language Selector */}
              <div className="language-selector">
                <MdLanguage className="control-icon" />
                <select 
                  value={selectedLanguage} 
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="language-dropdown"
                  aria-label="Select Language"
                >
                  {languages.map(lang => (
                    <option key={lang.code} value={lang.code}>
                      {lang.native} ({lang.name})
                    </option>
                  ))}
                </select>
              </div>

              {/* Font Size Controls */}
              <div className="font-controls">
                <MdFontDownload className="control-icon" />
                <button 
                  onClick={() => handleFontSizeChange('small')}
                  className={`font-btn ${fontSize === 'small' ? 'active' : ''}`}
                  aria-label="Small Font"
                >
                  A-
                </button>
                <button 
                  onClick={() => handleFontSizeChange('medium')}
                  className={`font-btn ${fontSize === 'medium' ? 'active' : ''}`}
                  aria-label="Medium Font"
                >
                  A
                </button>
                <button 
                  onClick={() => handleFontSizeChange('large')}
                  className={`font-btn ${fontSize === 'large' ? 'active' : ''}`}
                  aria-label="Large Font"
                >
                  A+
                </button>
              </div>

              {/* Accessibility Controls */}
              <div className="accessibility-controls">
                <button 
                  onClick={toggleHighContrast}
                  className={`contrast-btn ${highContrast ? 'active' : ''}`}
                  aria-label="Toggle High Contrast"
                >
                  <MdContrast className="control-icon" />
                  High Contrast
                </button>
                <button className="screen-reader-btn" aria-label="Screen Reader Mode">
                  <FaAccessibleIcon className="control-icon" />
                  Screen Reader
                </button>
              </div>
            </div>

            <div className="control-right">
              <button className="control-btn" aria-label="Print Page">
                <FaPrint className="control-icon" />
                Print
              </button>
              <button className="control-btn" aria-label="Help & FAQ">
                <FaQuestionCircle className="control-icon" />
                Help
              </button>
              <button className="control-btn" aria-label="Contact Us">
                <FaPhone className="control-icon" />
                Contact
              </button>
              <div className="accessibility-indicator">
                <MdAccessibility className="control-icon" />
                <span>WCAG 2.1 AA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Authentication Section */}
      <div className="auth-section">
        <div className="container">
          <div className="auth-content">
            <div className="auth-left">
              <span className="guest-indicator">👤 Guest Access</span>
            </div>
            <div className="auth-right">
              <button className="auth-btn digilocker">
                <FaSignInAlt className="auth-icon" />
                Sign in with DigiLocker
              </button>
              <button className="auth-btn aadhaar">
                Aadhaar Login
              </button>
              <button className="auth-btn mobile">
                Mobile OTP
              </button>
              <button className="auth-btn register">
                New User Registration
              </button>
              <div className="user-menu">
                <FaUser className="user-icon" />
                <span>Profile</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="main-nav-bar">
        <div className="container">
          <div className="nav-content">
            {/* Logo Area */}
            <div className="logo-area">
              <div className="main-logo">
                <div className="logo-emblem">
                  <img src="/assets/images/ingres-logo.png" alt="INGRES" className="logo-img" />
                  <span className="logo-fallback">💧</span>
                </div>
                <div className="logo-text">
                  <h1 className="logo-title">INGRES</h1>
                  <p className="logo-tagline">Empowering Water Resource Management</p>
                </div>
              </div>
              <div className="collaboration-badges">
                <div className="iit-badge">
                  <img src="/assets/images/iit-logo.png" alt="IIT Hyderabad" className="badge-img" />
                  <span className="badge-fallback">🎓</span>
                  <span>IIT Hyderabad</span>
                </div>
                <div className="digital-india-badge">
                  <img src="/assets/images/digital-india.png" alt="Digital India" className="badge-img" />
                  <span className="badge-fallback">🇮🇳</span>
                  <span>Digital India</span>
                </div>
                <div className="version-info">
                  <span className="version">v2.1.0</span>
                  <span className="environment">LIVE</span>
                </div>
              </div>
            </div>

            {/* Main Menu */}
            <nav className="main-menu">
              <button 
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle Menu"
              >
                <FaBars />
              </button>
              <ul className={`menu-list ${isMenuOpen ? 'menu-open' : ''}`}>
                <li><a href="/" className="menu-link active">Home Dashboard</a></li>
                <li><a href="/gis-explorer" className="menu-link">GIS Data Explorer</a></li>
                <li><a href="/reports" className="menu-link">Reports & Analytics</a></li>
                <li><a href="/downloads" className="menu-link">Data Download Center</a></li>
                <li><a href="/methodology" className="menu-link">Methodology & Documentation</a></li>
                <li><a href="/training" className="menu-link">Training & Capacity Building</a></li>
                <li><a href="/news" className="menu-link">News & Updates</a></li>
                <li><a href="/stakeholder" className="menu-link">Stakeholder Portal</a></li>
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Breadcrumb Navigation */}
      <div className="breadcrumb-nav">
        <div className="container">
          <div className="breadcrumb-content">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <ol className="breadcrumb-list">
                <li><a href="/">Home</a></li>
                <li><a href="/gis-explorer">GIS Data</a></li>
                <li><a href="/gis-explorer/india">India</a></li>
                <li className="current">Select State</li>
              </ol>
            </nav>
            <div className="breadcrumb-actions">
              <button className="breadcrumb-btn" aria-label="Go Back">← Back</button>
              <button className="breadcrumb-btn" aria-label="Go Forward">Forward →</button>
              <button className="breadcrumb-btn" aria-label="Bookmark">🔖 Bookmark</button>
              <button className="breadcrumb-btn" aria-label="Share">🔗 Share</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
