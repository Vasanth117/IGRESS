import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaMapMarkedAlt, 
  FaChartLine, 
  FaEye, 
  FaDatabase,
  FaWater,
  FaLeaf,
  FaIndustry,
  FaUniversity,
  FaGlobe,
  FaUsers,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaExternalLinkAlt,
  FaDownload,
  FaPlay
} from 'react-icons/fa';
import AOS from 'aos';
import './Projects.css';

const Projects = () => {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const featuredProjects = [
    {
      id: 'national-groundwater-atlas',
      title: 'National Groundwater Atlas',
      category: 'Government Initiative',
      description: 'Comprehensive digital atlas mapping groundwater resources across all Indian states with real-time monitoring and analysis capabilities.',
      image: '/api/placeholder/400/250',
      status: 'Completed',
      duration: '2022-2024',
      location: 'Pan-India',
      technologies: ['GIS', 'Remote Sensing', 'Machine Learning', 'Web GIS'],
      impact: '28 States Covered, 50TB+ Data Processed, 1000+ Monitoring Points',
      link: '/projects/national-groundwater-atlas'
    },
    {
      id: 'smart-irrigation-system',
      title: 'Smart Irrigation Management System',
      category: 'Agricultural Technology',
      description: 'IoT-based precision irrigation system using groundwater data and weather forecasting to optimize water usage in agriculture.',
      image: '/api/placeholder/400/250',
      status: 'Ongoing',
      duration: '2023-2025',
      location: 'Punjab, Haryana, UP',
      technologies: ['IoT', 'AI/ML', 'Weather APIs', 'Mobile Apps'],
      impact: '30% Water Savings, 500+ Farmers Benefited, 10,000 Acres Covered',
      link: '/projects/smart-irrigation'
    },
    {
      id: 'drought-prediction-model',
      title: 'AI-Powered Drought Prediction',
      category: 'Climate Research',
      description: 'Advanced machine learning model for early drought prediction using satellite data, groundwater levels, and climate patterns.',
      image: '/api/placeholder/400/250',
      status: 'Completed',
      duration: '2021-2023',
      location: 'Rajasthan, Gujarat, Maharashtra',
      technologies: ['Deep Learning', 'Satellite Data', 'Climate Models', 'Python'],
      impact: '85% Accuracy, 6-Month Early Warning, 3 States Implemented',
      link: '/projects/drought-prediction'
    }
  ];

  const allProjects = [
    {
      title: 'Urban Groundwater Monitoring Network',
      category: 'Urban Planning',
      year: '2024',
      status: 'Ongoing',
      description: 'Real-time monitoring network for urban groundwater in major metropolitan cities.',
      technologies: ['IoT Sensors', 'Real-time Analytics', 'Mobile Apps']
    },
    {
      title: 'Coastal Aquifer Salinity Assessment',
      category: 'Environmental Study',
      year: '2023',
      status: 'Completed',
      description: 'Comprehensive study of saltwater intrusion in coastal aquifers along Indian coastline.',
      technologies: ['Geophysical Surveys', 'Water Quality Analysis', 'GIS Mapping']
    },
    {
      title: 'Rainwater Harvesting Optimization',
      category: 'Water Conservation',
      year: '2023',
      status: 'Completed',
      description: 'AI-driven site selection and design optimization for rainwater harvesting structures.',
      technologies: ['Machine Learning', 'Hydrological Modeling', 'GIS Analysis']
    },
    {
      title: 'Industrial Water Footprint Analysis',
      category: 'Industrial Sustainability',
      year: '2022',
      status: 'Completed',
      description: 'Comprehensive water footprint assessment for major industrial clusters.',
      technologies: ['Data Analytics', 'Sustainability Metrics', 'Reporting Tools']
    },
    {
      title: 'Community Water Security Index',
      category: 'Social Impact',
      year: '2022',
      status: 'Completed',
      description: 'Development of comprehensive index to assess community-level water security.',
      technologies: ['Statistical Analysis', 'Survey Tools', 'Dashboard Development']
    },
    {
      title: 'Groundwater Quality Mapping',
      category: 'Public Health',
      year: '2021',
      status: 'Completed',
      description: 'State-wide groundwater quality assessment and contamination risk mapping.',
      technologies: ['Laboratory Analysis', 'Spatial Interpolation', 'Risk Assessment']
    }
  ];

  const projectStats = [
    { number: '50+', label: 'Projects Completed', icon: <FaCheckCircle /> },
    { number: '15+', label: 'States Covered', icon: <FaMapMarkerAlt /> },
    { number: '100TB+', label: 'Data Processed', icon: <FaDatabase /> },
    { number: '10M+', label: 'People Impacted', icon: <FaUsers /> }
  ];

  const categories = [
    { name: 'Government Initiatives', count: 12, icon: <FaGlobe /> },
    { name: 'Agricultural Technology', count: 8, icon: <FaLeaf /> },
    { name: 'Climate Research', count: 6, icon: <FaChartLine /> },
    { name: 'Urban Planning', count: 7, icon: <FaIndustry /> },
    { name: 'Environmental Studies', count: 9, icon: <FaWater /> },
    { name: 'Academic Research', count: 8, icon: <FaUniversity /> }
  ];

  return (
    <div className="projects-page">
      {/* Hero Section */}
      <section className="projects-hero">
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <h1 className="hero-title">
              Our <span className="highlight">Projects</span>
            </h1>
            <p className="hero-description">
              Transforming water resource management through innovative projects that combine 
              cutting-edge technology with real-world impact across India's diverse landscapes.
            </p>
            <div className="hero-stats">
              {projectStats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-projects">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-description">
              Flagship projects showcasing our expertise in water resource management and technology innovation
            </p>
          </div>
          
          <div className="featured-grid">
            {featuredProjects.map((project, index) => (
              <div 
                key={project.id} 
                className="featured-project-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-status">
                    <span className={`status-badge ${project.status.toLowerCase()}`}>
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="project-content">
                  <div className="project-category">{project.category}</div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-details">
                    <div className="detail-item">
                      <FaCalendarAlt className="detail-icon" />
                      <span>{project.duration}</span>
                    </div>
                    <div className="detail-item">
                      <FaMapMarkerAlt className="detail-icon" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                  
                  <div className="project-technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  
                  <div className="project-impact">
                    <strong>Impact:</strong> {project.impact}
                  </div>
                  
                  <div className="project-actions">
                    <Link to={project.link} className="btn btn-primary">
                      View Details <FaExternalLinkAlt />
                    </Link>
                    <button className="btn btn-secondary">
                      <FaDownload /> Case Study
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="project-categories">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Project Categories</h2>
            <p className="section-description">
              Our diverse portfolio spans multiple domains of water resource management
            </p>
          </div>
          
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div 
                key={index} 
                className="category-card"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <div className="category-count">{category.count} Projects</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="all-projects">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">All Projects</h2>
            <p className="section-description">
              Complete portfolio of our water resource management initiatives
            </p>
          </div>
          
          <div className="projects-list">
            {allProjects.map((project, index) => (
              <div 
                key={index} 
                className="project-item"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="project-header">
                  <div className="project-info">
                    <h3 className="project-name">{project.title}</h3>
                    <div className="project-meta">
                      <span className="project-category">{project.category}</span>
                      <span className="project-year">{project.year}</span>
                      <span className={`project-status ${project.status.toLowerCase()}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="projects-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Ready to Start Your Project?</h2>
            <p className="cta-description">
              Let's collaborate on innovative water resource management solutions 
              that create lasting impact for communities and the environment.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Discuss Your Project
              </Link>
              <Link to="/services" className="btn btn-secondary">
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
