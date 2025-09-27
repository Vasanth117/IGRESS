import React, { useEffect } from 'react';
import { FaUsers, FaLightbulb, FaGlobe, FaAward, FaHandshake, FaRocket } from 'react-icons/fa';
import AOS from 'aos';
import './About.css';

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100
    });
  }, []);

  const values = [
    {
      icon: <FaLightbulb />,
      title: 'Innovation',
      description: 'Pioneering cutting-edge solutions for water resource management through advanced technology and research.'
    },
    {
      icon: <FaUsers />,
      title: 'Collaboration',
      description: 'Working together with government agencies, research institutions, and communities for sustainable water management.'
    },
    {
      icon: <FaGlobe />,
      title: 'Sustainability',
      description: 'Committed to preserving India\'s water resources for future generations through responsible management practices.'
    },
    {
      icon: <FaAward />,
      title: 'Excellence',
      description: 'Maintaining the highest standards in data accuracy, system reliability, and user experience.'
    }
  ];

  const milestones = [
    {
      year: '2020',
      title: 'Project Inception',
      description: 'INGRES project launched as a collaboration between CGWB and IIT Hyderabad under Digital India initiative.'
    },
    {
      year: '2021',
      title: 'Pilot Implementation',
      description: 'Successfully deployed pilot version across 5 states with real-time groundwater monitoring capabilities.'
    },
    {
      year: '2022',
      title: 'National Rollout',
      description: 'Expanded coverage to all 28 states and 8 union territories with advanced GIS mapping features.'
    },
    {
      year: '2023',
      title: 'AI Integration',
      description: 'Integrated machine learning algorithms for predictive analytics and automated reporting systems.'
    },
    {
      year: '2024',
      title: 'Global Recognition',
      description: 'Received international acclaim and became a model for water resource management systems worldwide.'
    }
  ];

  const partnerships = [
    {
      name: 'Central Ground Water Board',
      role: 'Primary Government Partner',
      description: 'Leading the initiative with policy guidance and regulatory framework.'
    },
    {
      name: 'IIT Hyderabad',
      role: 'Technology Partner',
      description: 'Providing cutting-edge research and technical expertise for system development.'
    },
    {
      name: 'Digital India',
      role: 'Program Umbrella',
      description: 'Supporting digital transformation of water resource management in India.'
    },
    {
      name: 'State Water Boards',
      role: 'Implementation Partners',
      description: 'Collaborating on ground-level data collection and system deployment.'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content" data-aos="fade-up">
            <h1 className="about-hero-title">
              Transforming India's Water Future
            </h1>
            <p className="about-hero-description">
              INGRES represents a groundbreaking collaboration between government expertise 
              and academic excellence, creating India's most comprehensive groundwater 
              resource management system.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision-section">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission-card" data-aos="fade-right">
              <div className="card-icon">
                <FaRocket />
              </div>
              <h2 className="card-title">Our Mission</h2>
              <p className="card-description">
                To revolutionize groundwater resource management in India through 
                innovative technology, comprehensive data analytics, and collaborative 
                governance, ensuring sustainable water security for all citizens.
              </p>
            </div>
            <div className="vision-card" data-aos="fade-left">
              <div className="card-icon">
                <FaGlobe />
              </div>
              <h2 className="card-title">Our Vision</h2>
              <p className="card-description">
                To become the global benchmark for water resource management systems, 
                empowering nations worldwide with the tools and knowledge needed for 
                sustainable water governance and conservation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text" data-aos="fade-right">
              <h2 className="story-title">Our Story</h2>
              <p className="story-paragraph">
                Born from the urgent need to address India's growing water crisis, 
                INGRES emerged as a visionary project under the Digital India initiative. 
                Recognizing that effective water management requires both cutting-edge 
                technology and deep domain expertise, the Central Ground Water Board 
                partnered with IIT Hyderabad to create something unprecedented.
              </p>
              <p className="story-paragraph">
                What started as an ambitious idea to digitize groundwater data has 
                evolved into a comprehensive ecosystem that serves government agencies, 
                researchers, and water management professionals across the nation. 
                Today, INGRES stands as a testament to what's possible when innovation 
                meets purpose.
              </p>
              <p className="story-paragraph">
                Our journey continues as we expand our capabilities, integrate new 
                technologies, and work towards a water-secure future for India and beyond.
              </p>
            </div>
            <div className="story-visual" data-aos="fade-left">
              <div className="story-image">
                <div className="image-placeholder">
                  <span className="placeholder-icon">🌊</span>
                  <p>India's Water Heritage</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-description">
              The principles that guide our mission and shape our approach to 
              water resource management.
            </p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="value-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Our Journey</h2>
            <p className="section-description">
              Key milestones in the development and evolution of INGRES.
            </p>
          </div>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div 
                key={index} 
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                data-aos={index % 2 === 0 ? 'fade-right' : 'fade-left'}
                data-aos-delay={index * 100}
              >
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 className="timeline-title">{milestone.title}</h3>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
                <div className="timeline-marker"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships Section */}
      <section className="partnerships-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Strategic Partnerships</h2>
            <p className="section-description">
              Collaborating with leading institutions to drive innovation in 
              water resource management.
            </p>
          </div>
          <div className="partnerships-grid">
            {partnerships.map((partner, index) => (
              <div 
                key={index} 
                className="partner-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="partner-icon">
                  <FaHandshake />
                </div>
                <h3 className="partner-name">{partner.name}</h3>
                <div className="partner-role">{partner.role}</div>
                <p className="partner-description">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact-section">
        <div className="container">
          <div className="impact-content" data-aos="fade-up">
            <h2 className="impact-title">Making a Difference</h2>
            <p className="impact-description">
              Through INGRES, we're not just managing data – we're empowering 
              communities, supporting policy makers, and contributing to a 
              sustainable water future for India.
            </p>
            <div className="impact-stats">
              <div className="impact-stat" data-aos="zoom-in" data-aos-delay="100">
                <div className="stat-number">28+</div>
                <div className="stat-label">States Covered</div>
              </div>
              <div className="impact-stat" data-aos="zoom-in" data-aos-delay="200">
                <div className="stat-number">500K+</div>
                <div className="stat-label">Data Points</div>
              </div>
              <div className="impact-stat" data-aos="zoom-in" data-aos-delay="300">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Active Users</div>
              </div>
              <div className="impact-stat" data-aos="zoom-in" data-aos-delay="400">
                <div className="stat-number">24/7</div>
                <div className="stat-label">System Availability</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
