import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function About() {
  const totalProjects = portfolio.projects.length;
  const totalExperience = portfolio.experience.length;
  const totalSkills = portfolio.skills.reduce((acc, group) => acc + group.items.length, 0);

  return (
    <Section id="about" title="About" hint="My Journey as a Java Full Stack Developer">
      <div className="about-container">
        {/* Enhanced Introduction Section */}
        <div className="about-intro-card modern-intro">
          <div className="intro-background">
            <div className="gradient-orb orb-1"></div>
            <div className="gradient-orb orb-2"></div>
            <div className="gradient-orb orb-3"></div>
            <div className="grid-pattern"></div>
            <div className="particle-field"></div>
          </div>
          
          <div className="intro-content">
            <div className="profile-header">
              <div className="profile-badge">
                <div className="badge-background"></div>
                <div className="badge-content">
                  <div className="profile-avatar">
                    <div className="avatar-glow"></div>
                    <span className="avatar-text">MP</span>
                  </div>
                  <div className="profile-info">
                    <h2 className="profile-name">{portfolio.name}</h2>
                    <p className="profile-role">Java Full Stack Developer</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="stats-showcase">
              <div className="stats-container">
                <div className="stat-item stat-primary">
                  <div className="stat-icon-container">
                    <span className="stat-icon">💼</span>
                    <div className="icon-glow"></div>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{totalExperience}+</span>
                    <span className="stat-label">Years Experience</span>
                  </div>
                </div>
                
                <div className="stat-item stat-secondary">
                  <div className="stat-icon-container">
                    <span className="stat-icon">🚀</span>
                    <div className="icon-glow"></div>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{totalProjects}</span>
                    <span className="stat-label">Projects</span>
                  </div>
                </div>
                
                <div className="stat-item stat-accent">
                  <div className="stat-icon-container">
                    <span className="stat-icon">⚡</span>
                    <div className="icon-glow"></div>
                  </div>
                  <div className="stat-info">
                    <span className="stat-value">{totalSkills}+</span>
                    <span className="stat-label">Technologies</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="intro-description">
              <div className="description-card">
                {portfolio.about.map((paragraph, index) => (
                  <div key={index} className="description-item">
                    <div className="description-marker">
                      <div className="marker-dot"></div>
                      <div className="marker-line"></div>
                    </div>
                    <p className="description-text">
                      {paragraph}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        {portfolio.education && portfolio.education.length > 0 && (
          <div className="education-section modern-education">
            <div className="education-header">
              <div className="header-decoration">
                <div className="deco-line"></div>
                <div className="deco-dot"></div>
                <div className="deco-line"></div>
              </div>
              <h3 className="education-title">
                <span className="title-icon">🎓</span>
                Education
              </h3>
              <div className="header-decoration">
                <div className="deco-line"></div>
                <div className="deco-dot"></div>
                <div className="deco-line"></div>
              </div>
            </div>
            
            <div className="education-grid">
              {portfolio.education.map((edu, index) => (
                <div key={index} className="education-card enhanced-edu-card">
                  <div className="edu-header">
                    <div className="edu-icon-wrapper">
                      <span className="edu-icon">🎓</span>
                      <div className="edu-glow"></div>
                    </div>
                    <div className="edu-year-badge">{edu.year}</div>
                  </div>
                  
                  <div className="edu-main-content">
                    <h4 className="edu-degree">{edu.degree}</h4>
                    <p className="edu-institution">{edu.institution}</p>
                    
                    {edu.description && (
                      <div className="edu-description-wrapper">
                        <div className="description-line"></div>
                        <p className="edu-description">{edu.description}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="edu-footer">
                    <div className="edu-achievements">
                      <div className="achievement-badge">
                        <span className="badge-icon">⭐</span>
                        <span className="badge-text">First Class</span>
                      </div>
                      <div className="achievement-badge">
                        <span className="badge-icon">🏆</span>
                        <span className="badge-text">Distinction</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="education-decoration">
                    <div className="deco-corner tl"></div>
                    <div className="deco-corner tr"></div>
                    <div className="deco-corner bl"></div>
                    <div className="deco-corner br"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Journey Timeline */}
        <div className="journey-section modern-journey">
          <div className="journey-header">
            <div className="header-decoration">
              <div className="deco-line"></div>
              <div className="deco-dot"></div>
              <div className="deco-line"></div>
            </div>
            <h3 className="journey-title">
              <span className="title-icon">🚀</span>
              Professional Journey
            </h3>
            <div className="header-decoration">
              <div className="deco-line"></div>
              <div className="deco-dot"></div>
              <div className="deco-line"></div>
            </div>
          </div>
          
          <div className="journey-timeline">
            <div className="timeline-track">
              <div className="timeline-line"></div>
            </div>
            
            <div className="journey-item timeline-item">
              <div className="timeline-marker">
                <div className="marker-circle">
                  <div className="marker-core">
                    <span className="marker-icon">💼</span>
                  </div>
                  <div className="marker-ring"></div>
                </div>
              </div>
              <div className="timeline-content">
                <div className="content-card">
                  <div className="content-header">
                    <h4 className="content-title">Professional Start</h4>
                    <div className="time-badge">2024</div>
                  </div>
                  <p className="content-subtitle">Junior Java Developer</p>
                  <p className="content-description">
                    Started with enterprise Java applications, learned Spring Boot, REST APIs, and database optimization
                  </p>
                  <div className="content-footer">
                    <div className="tech-tags">
                      <span className="tech-tag">Spring Boot</span>
                      <span className="tech-tag">REST APIs</span>
                      <span className="tech-tag">MySQL</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="journey-item timeline-item">
              <div className="timeline-marker">
                <div className="marker-circle">
                  <div className="marker-core">
                    <span className="marker-icon">📚</span>
                  </div>
                  <div className="marker-ring"></div>
                </div>
              </div>
              <div className="timeline-content">
                <div className="content-card">
                  <div className="content-header">
                    <h4 className="content-title">Skill Development</h4>
                    <div className="time-badge">2025</div>
                  </div>
                  <p className="content-subtitle">Basics to Intermediate to Professional</p>
                  <p className="content-description">
                    Mastered core Java concepts, advanced frameworks, and professional development practices
                  </p>
                  <div className="content-footer">
                    <div className="tech-tags">
                      <span className="tech-tag">Core Java</span>
                      <span className="tech-tag">Advanced Spring</span>
                      <span className="tech-tag">Professional Dev</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="journey-item timeline-item">
              <div className="timeline-marker">
                <div className="marker-circle">
                  <div className="marker-core">
                    <span className="marker-icon">⚡</span>
                  </div>
                  <div className="marker-ring"></div>
                </div>
              </div>
              <div className="timeline-content">
                <div className="content-card">
                  <div className="content-header">
                    <h4 className="content-title">Full Stack Evolution</h4>
                    <div className="time-badge">2026</div>
                  </div>
                  <p className="content-subtitle">Java Full Stack Developer</p>
                  <p className="content-description">
                    Expanded to React.js, microservices, cloud technologies, and leading development projects
                  </p>
                  <div className="content-footer">
                    <div className="tech-tags">
                      <span className="tech-tag">React.js</span>
                      <span className="tech-tag">Microservices</span>
                      <span className="tech-tag">AWS</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

