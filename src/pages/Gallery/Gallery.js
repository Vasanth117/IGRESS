import React, { useEffect, useState } from 'react';
import { 
  FaImages, 
  FaVideo, 
  FaMapMarkedAlt, 
  FaChartLine,
  FaCamera,
  FaPlay,
  FaExpand,
  FaDownload,
  FaFilter,
  FaSearch,
  FaTimes,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import AOS from 'aos';
import './Gallery.css';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const categories = [
    { id: 'all', name: 'All Media', icon: <FaImages /> },
    { id: 'projects', name: 'Project Photos', icon: <FaCamera /> },
    { id: 'maps', name: 'Maps & Visualizations', icon: <FaMapMarkedAlt /> },
    { id: 'charts', name: 'Data Analytics', icon: <FaChartLine /> },
    { id: 'videos', name: 'Videos', icon: <FaVideo /> }
  ];

  const galleryItems = [
    {
      id: 1,
      type: 'image',
      category: 'projects',
      title: 'Groundwater Monitoring Station Installation',
      description: 'Installation of advanced IoT sensors for real-time groundwater monitoring in Rajasthan',
      image: '/api/placeholder/400/300',
      date: '2024-03-15',
      location: 'Rajasthan, India',
      tags: ['IoT', 'Monitoring', 'Installation']
    },
    {
      id: 2,
      type: 'image',
      category: 'maps',
      title: 'National Groundwater Atlas - Tamil Nadu',
      description: 'Comprehensive groundwater level mapping across Tamil Nadu districts',
      image: '/api/placeholder/400/300',
      date: '2024-02-20',
      location: 'Tamil Nadu, India',
      tags: ['GIS', 'Mapping', 'Atlas']
    },
    {
      id: 3,
      type: 'video',
      category: 'videos',
      title: 'Smart Irrigation System Demo',
      description: 'Demonstration of AI-powered precision irrigation system in Punjab',
      image: '/api/placeholder/400/300',
      date: '2024-01-10',
      location: 'Punjab, India',
      tags: ['AI', 'Irrigation', 'Demo'],
      duration: '3:45'
    },
    {
      id: 4,
      type: 'image',
      category: 'charts',
      title: 'Drought Prediction Model Results',
      description: 'Machine learning model accuracy visualization for drought prediction',
      image: '/api/placeholder/400/300',
      date: '2023-12-05',
      location: 'Maharashtra, India',
      tags: ['ML', 'Analytics', 'Prediction']
    },
    {
      id: 5,
      type: 'image',
      category: 'projects',
      title: 'Community Water Testing Program',
      description: 'Field testing of groundwater quality in rural communities',
      image: '/api/placeholder/400/300',
      date: '2023-11-18',
      location: 'Gujarat, India',
      tags: ['Testing', 'Community', 'Quality']
    },
    {
      id: 6,
      type: 'image',
      category: 'maps',
      title: 'Coastal Aquifer Salinity Mapping',
      description: 'Saltwater intrusion assessment along the western coastline',
      image: '/api/placeholder/400/300',
      date: '2023-10-22',
      location: 'Kerala, India',
      tags: ['Coastal', 'Salinity', 'Assessment']
    },
    {
      id: 7,
      type: 'video',
      category: 'videos',
      title: 'INGRES Platform Overview',
      description: 'Complete walkthrough of the INGRES groundwater management platform',
      image: '/api/placeholder/400/300',
      date: '2023-09-30',
      location: 'Digital Platform',
      tags: ['Platform', 'Overview', 'Tutorial'],
      duration: '8:20'
    },
    {
      id: 8,
      type: 'image',
      category: 'charts',
      title: 'Water Security Index Dashboard',
      description: 'Interactive dashboard showing community water security metrics',
      image: '/api/placeholder/400/300',
      date: '2023-08-14',
      location: 'Pan-India',
      tags: ['Dashboard', 'Security', 'Metrics']
    },
    {
      id: 9,
      type: 'image',
      category: 'projects',
      title: 'Rainwater Harvesting Structure',
      description: 'AI-optimized rainwater harvesting system construction',
      image: '/api/placeholder/400/300',
      date: '2023-07-28',
      location: 'Karnataka, India',
      tags: ['Harvesting', 'Construction', 'AI']
    },
    {
      id: 10,
      type: 'image',
      category: 'maps',
      title: 'Urban Groundwater Network Map',
      description: 'Real-time monitoring network visualization for metropolitan cities',
      image: '/api/placeholder/400/300',
      date: '2023-06-12',
      location: 'Delhi NCR, India',
      tags: ['Urban', 'Network', 'Real-time']
    },
    {
      id: 11,
      type: 'video',
      category: 'videos',
      title: 'Field Research Documentation',
      description: 'Documentary of groundwater research activities across different states',
      image: '/api/placeholder/400/300',
      date: '2023-05-20',
      location: 'Multiple States',
      tags: ['Research', 'Documentary', 'Field'],
      duration: '12:15'
    },
    {
      id: 12,
      type: 'image',
      category: 'charts',
      title: 'Climate Impact Analysis',
      description: 'Visualization of climate change impact on groundwater resources',
      image: '/api/placeholder/400/300',
      date: '2023-04-08',
      location: 'National Analysis',
      tags: ['Climate', 'Impact', 'Analysis']
    }
  ];

  const filteredItems = galleryItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const openModal = (item) => {
    setSelectedMedia(item);
  };

  const closeModal = () => {
    setSelectedMedia(null);
  };

  const navigateMedia = (direction) => {
    const currentIndex = filteredItems.findIndex(item => item.id === selectedMedia.id);
    let newIndex;
    
    if (direction === 'next') {
      newIndex = (currentIndex + 1) % filteredItems.length;
    } else {
      newIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    }
    
    setSelectedMedia(filteredItems[newIndex]);
  };

  return (
    <div className="gallery-page">
      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <h1 className="hero-title">
              Media <span className="highlight">Gallery</span>
            </h1>
            <p className="hero-description">
              Explore our comprehensive collection of project documentation, data visualizations, 
              and insights from groundwater management initiatives across India.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <FaImages className="stat-icon" />
                <div className="stat-number">200+</div>
                <div className="stat-label">Images</div>
              </div>
              <div className="stat-item">
                <FaVideo className="stat-icon" />
                <div className="stat-number">25+</div>
                <div className="stat-label">Videos</div>
              </div>
              <div className="stat-item">
                <FaMapMarkedAlt className="stat-icon" />
                <div className="stat-number">50+</div>
                <div className="stat-label">Maps</div>
              </div>
              <div className="stat-item">
                <FaChartLine className="stat-icon" />
                <div className="stat-number">100+</div>
                <div className="stat-label">Visualizations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="gallery-filters">
        <div className="container">
          <div className="filters-content" data-aos="fade-up">
            <div className="search-bar">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search gallery..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.icon}
                  <span>{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="gallery-grid-section">
        <div className="container">
          <div className="gallery-grid">
            {filteredItems.map((item, index) => (
              <div 
                key={item.id} 
                className={`gallery-item ${item.type}`}
                data-aos="fade-up"
                data-aos-delay={index * 50}
                onClick={() => openModal(item)}
              >
                <div className="item-image">
                  <img src={item.image} alt={item.title} />
                  <div className="item-overlay">
                    <div className="overlay-content">
                      {item.type === 'video' && (
                        <div className="video-indicator">
                          <FaPlay className="play-icon" />
                          <span className="duration">{item.duration}</span>
                        </div>
                      )}
                      <div className="item-actions">
                        <button className="action-btn">
                          <FaExpand />
                        </button>
                        <button className="action-btn">
                          <FaDownload />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item-info">
                  <h3 className="item-title">{item.title}</h3>
                  <p className="item-description">{item.description}</p>
                  <div className="item-meta">
                    <span className="item-date">{new Date(item.date).toLocaleDateString()}</span>
                    <span className="item-location">{item.location}</span>
                  </div>
                  <div className="item-tags">
                    {item.tags.map((tag, idx) => (
                      <span key={idx} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {filteredItems.length === 0 && (
            <div className="no-results" data-aos="fade-up">
              <FaImages className="no-results-icon" />
              <h3>No items found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedMedia && (
        <div className="gallery-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <FaTimes />
            </button>
            
            <button className="modal-nav prev" onClick={() => navigateMedia('prev')}>
              <FaChevronLeft />
            </button>
            
            <button className="modal-nav next" onClick={() => navigateMedia('next')}>
              <FaChevronRight />
            </button>
            
            <div className="modal-media">
              {selectedMedia.type === 'video' ? (
                <div className="video-container">
                  <img src={selectedMedia.image} alt={selectedMedia.title} />
                  <div className="video-overlay">
                    <FaPlay className="video-play-btn" />
                    <span className="video-duration">{selectedMedia.duration}</span>
                  </div>
                </div>
              ) : (
                <img src={selectedMedia.image} alt={selectedMedia.title} />
              )}
            </div>
            
            <div className="modal-info">
              <h2 className="modal-title">{selectedMedia.title}</h2>
              <p className="modal-description">{selectedMedia.description}</p>
              <div className="modal-meta">
                <span className="modal-date">{new Date(selectedMedia.date).toLocaleDateString()}</span>
                <span className="modal-location">{selectedMedia.location}</span>
              </div>
              <div className="modal-tags">
                {selectedMedia.tags.map((tag, idx) => (
                  <span key={idx} className="modal-tag">{tag}</span>
                ))}
              </div>
              <div className="modal-actions">
                <button className="btn btn-primary">
                  <FaDownload /> Download
                </button>
                <button className="btn btn-secondary">
                  <FaExpand /> Full Screen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
