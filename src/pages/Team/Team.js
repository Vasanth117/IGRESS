import React, { useEffect } from 'react';
import { 
  FaLinkedin, 
  FaTwitter, 
  FaEnvelope, 
  FaGraduationCap,
  FaAward,
  FaUsers,
  FaGlobe,
  FaChartLine,
  FaCode,
  FaFlask,
  FaQuoteLeft
} from 'react-icons/fa';
import AOS from 'aos';
import './Team.css';

const Team = () => {
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true
    });
  }, []);

  const leadership = [
    {
      id: 1,
      name: 'Dr. Rajesh Kumar',
      position: 'Chief Executive Officer & Founder',
      department: 'Leadership',
      image: '/api/placeholder/300/300',
      bio: 'Leading water resource management expert with 20+ years of experience in groundwater research and policy development.',
      education: 'PhD in Hydrogeology, IIT Delhi',
      specialization: 'Groundwater Management, Policy Development',
      achievements: ['Padma Shri Recipient 2020', 'Published 150+ Research Papers', 'UNESCO Water Expert'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'rajesh.kumar@ingres.in'
      }
    },
    {
      id: 2,
      name: 'Dr. Priya Sharma',
      position: 'Chief Technology Officer',
      department: 'Technology',
      image: '/api/placeholder/300/300',
      bio: 'Technology visionary specializing in AI/ML applications for environmental monitoring and predictive analytics.',
      education: 'PhD in Computer Science, IISc Bangalore',
      specialization: 'Artificial Intelligence, Machine Learning, Data Science',
      achievements: ['Google AI Research Award', '50+ Patents Filed', 'IEEE Fellow'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'priya.sharma@ingres.in'
      }
    },
    {
      id: 3,
      name: 'Dr. Arun Patel',
      position: 'Chief Scientific Officer',
      department: 'Research',
      image: '/api/placeholder/300/300',
      bio: 'Renowned hydrogeologist with expertise in groundwater modeling and climate change impact assessment.',
      education: 'PhD in Environmental Science, JNU Delhi',
      specialization: 'Hydrogeology, Climate Modeling, Environmental Assessment',
      achievements: ['National Science Award', 'IPCC Contributing Author', '100+ Publications'],
      social: {
        linkedin: '#',
        twitter: '#',
        email: 'arun.patel@ingres.in'
      }
    }
  ];

  const teamMembers = [
    {
      id: 4,
      name: 'Sneha Reddy',
      position: 'Senior GIS Analyst',
      department: 'Technology',
      image: '/api/placeholder/250/250',
      specialization: 'GIS, Remote Sensing, Spatial Analysis',
      experience: '8 years',
      social: { linkedin: '#', email: 'sneha.reddy@ingres.in' }
    },
    {
      id: 5,
      name: 'Vikram Singh',
      position: 'Lead Data Scientist',
      department: 'Research',
      image: '/api/placeholder/250/250',
      specialization: 'Machine Learning, Statistical Analysis, Predictive Modeling',
      experience: '6 years',
      social: { linkedin: '#', email: 'vikram.singh@ingres.in' }
    },
    {
      id: 6,
      name: 'Anita Gupta',
      position: 'Field Operations Manager',
      department: 'Operations',
      image: '/api/placeholder/250/250',
      specialization: 'Field Research, Project Management, Community Engagement',
      experience: '10 years',
      social: { linkedin: '#', email: 'anita.gupta@ingres.in' }
    },
    {
      id: 7,
      name: 'Rahul Joshi',
      position: 'Software Architect',
      department: 'Technology',
      image: '/api/placeholder/250/250',
      specialization: 'Full-stack Development, Cloud Architecture, DevOps',
      experience: '7 years',
      social: { linkedin: '#', email: 'rahul.joshi@ingres.in' }
    },
    {
      id: 8,
      name: 'Dr. Meera Nair',
      position: 'Environmental Scientist',
      department: 'Research',
      image: '/api/placeholder/250/250',
      specialization: 'Water Quality, Environmental Impact, Laboratory Analysis',
      experience: '9 years',
      social: { linkedin: '#', email: 'meera.nair@ingres.in' }
    },
    {
      id: 9,
      name: 'Karthik Menon',
      position: 'IoT Systems Engineer',
      department: 'Technology',
      image: '/api/placeholder/250/250',
      specialization: 'IoT Development, Sensor Networks, Hardware Integration',
      experience: '5 years',
      social: { linkedin: '#', email: 'karthik.menon@ingres.in' }
    }
  ];

  const departments = [
    {
      name: 'Research & Development',
      icon: <FaFlask />,
      count: 15,
      description: 'Leading groundwater research and innovative solution development'
    },
    {
      name: 'Technology & Engineering',
      icon: <FaCode />,
      count: 12,
      description: 'Building cutting-edge platforms and data analysis tools'
    },
    {
      name: 'Field Operations',
      icon: <FaGlobe />,
      count: 20,
      description: 'On-ground implementation and community engagement'
    },
    {
      name: 'Data Analytics',
      icon: <FaChartLine />,
      count: 8,
      description: 'Advanced analytics and machine learning applications'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      position: 'UNESCO Water Programme Director',
      image: '/api/placeholder/80/80',
      quote: 'The INGRES team has consistently delivered groundbreaking research that has shaped water policy across developing nations.'
    },
    {
      id: 2,
      name: 'Prof. Michael Chen',
      position: 'Stanford University',
      image: '/api/placeholder/80/80',
      quote: 'Their innovative approach to combining traditional hydrogeology with modern AI techniques is truly revolutionary.'
    },
    {
      id: 3,
      name: 'Dr. Fatima Al-Rashid',
      position: 'World Bank Water Specialist',
      image: '/api/placeholder/80/80',
      quote: 'INGRES has set new standards for community-centered water resource management solutions.'
    }
  ];

  const stats = [
    { number: '50+', label: 'Team Members', icon: <FaUsers /> },
    { number: '15+', label: 'PhD Holders', icon: <FaGraduationCap /> },
    { number: '25+', label: 'Awards Won', icon: <FaAward /> },
    { number: '10+', label: 'Countries Served', icon: <FaGlobe /> }
  ];

  return (
    <div className="team-page">
      {/* Hero Section */}
      <section className="team-hero">
        <div className="container">
          <div className="hero-content" data-aos="fade-up">
            <h1 className="hero-title">
              Our <span className="highlight">Team</span>
            </h1>
            <p className="hero-description">
              Meet the passionate experts, researchers, and innovators who are transforming 
              water resource management through cutting-edge technology and deep domain expertise.
            </p>
            <div className="hero-stats">
              {stats.map((stat, index) => (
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

      {/* Leadership Section */}
      <section className="leadership-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-description">
              Visionary leaders driving innovation in water resource management
            </p>
          </div>
          
          <div className="leadership-grid">
            {leadership.map((leader, index) => (
              <div 
                key={leader.id} 
                className="leader-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <div className="leader-image">
                  <img src={leader.image} alt={leader.name} />
                </div>
                <div className="leader-content">
                  <h3 className="leader-name">{leader.name}</h3>
                  <div className="leader-position">{leader.position}</div>
                  <div className="leader-department">{leader.department}</div>
                  <p className="leader-bio">{leader.bio}</p>
                  
                  <div className="leader-details">
                    <div className="detail-section">
                      <h4>Education</h4>
                      <p>{leader.education}</p>
                    </div>
                    <div className="detail-section">
                      <h4>Specialization</h4>
                      <p>{leader.specialization}</p>
                    </div>
                    <div className="detail-section">
                      <h4>Key Achievements</h4>
                      <ul>
                        {leader.achievements.map((achievement, idx) => (
                          <li key={idx}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="leader-social">
                    <a href={leader.social.linkedin} className="social-link">
                      <FaLinkedin />
                    </a>
                    <a href={leader.social.twitter} className="social-link">
                      <FaTwitter />
                    </a>
                    <a href={`mailto:${leader.social.email}`} className="social-link">
                      <FaEnvelope />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="departments-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Our Departments</h2>
            <p className="section-description">
              Specialized teams working together to deliver comprehensive solutions
            </p>
          </div>
          
          <div className="departments-grid">
            {departments.map((dept, index) => (
              <div 
                key={index} 
                className="department-card"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="dept-icon">{dept.icon}</div>
                <h3 className="dept-name">{dept.name}</h3>
                <div className="dept-count">{dept.count} Members</div>
                <p className="dept-description">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="team-members-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">Team Members</h2>
            <p className="section-description">
              Talented professionals bringing diverse expertise to our mission
            </p>
          </div>
          
          <div className="members-grid">
            {teamMembers.map((member, index) => (
              <div 
                key={member.id} 
                className="member-card"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-content">
                  <h3 className="member-name">{member.name}</h3>
                  <div className="member-position">{member.position}</div>
                  <div className="member-department">{member.department}</div>
                  <div className="member-specialization">{member.specialization}</div>
                  <div className="member-experience">{member.experience} experience</div>
                  <div className="member-social">
                    <a href={member.social.linkedin} className="social-link">
                      <FaLinkedin />
                    </a>
                    <a href={`mailto:${member.social.email}`} className="social-link">
                      <FaEnvelope />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header" data-aos="fade-up">
            <h2 className="section-title">What Others Say</h2>
            <p className="section-description">
              Recognition from global leaders and institutions
            </p>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id} 
                className="testimonial-card"
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <FaQuoteLeft className="quote-icon" />
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} />
                  <div className="author-info">
                    <div className="author-name">{testimonial.name}</div>
                    <div className="author-position">{testimonial.position}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="join-team-cta">
        <div className="container">
          <div className="cta-content" data-aos="fade-up">
            <h2 className="cta-title">Join Our Mission</h2>
            <p className="cta-description">
              Be part of a team that's making a real difference in water resource management. 
              We're always looking for passionate individuals who share our vision.
            </p>
            <div className="cta-buttons">
              <a href="/careers" className="btn btn-primary">
                View Open Positions
              </a>
              <a href="/contact" className="btn btn-secondary">
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Team;
