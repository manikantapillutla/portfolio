import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function Resume() {
  return (
    <Section id="resume" title="Resume" hint="My Professional Resume">
      <div className="resume-container modern-resume">
        <div className="resume-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
          <div className="grid-pattern"></div>
        </div>
        
        <div className="resume-content">
          <div className="resume-header modern-header">
            <div className="profile-section">
              <div className="profile-avatar">
                <div className="avatar-glow"></div>
                <span className="avatar-text">MP</span>
              </div>
              <div className="profile-info">
                <h1 className="resume-name">{portfolio.name}</h1>
                <h2 className="resume-title">Java Full Stack Developer</h2>
                <div className="contact-grid">
                  <div className="contact-item">
                    <span className="contact-icon">📧</span>
                    <span>{portfolio.contact.email}</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">📍</span>
                    <span>{portfolio.location}</span>
                  </div>
                  <div className="contact-item">
                    <span className="contact-icon">🚀</span>
                    <span>{portfolio.availableFor}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="status-section">
              <div className="status-badge modern-status">
                <div className="status-dot"></div>
                <span>Available for Work</span>
              </div>
            </div>
          </div>

          <div className="resume-grid single-column">
            <div className="resume-column">
              <div className="resume-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <span className="title-icon">👨‍💼</span>
                    Professional Summary
                  </h3>
                </div>
                <div className="card-content">
                  {portfolio.about.map((paragraph, index) => (
                    <p key={index} className="summary-text">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="resume-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <span className="title-icon">🎓</span>
                    Education
                  </h3>
                </div>
                <div className="card-content">
                  {portfolio.education?.map((edu, index) => (
                    <div key={index} className="education-item modern-edu">
                      <div className="edu-header">
                        <h4 className="edu-degree">{edu.degree}</h4>
                        <div className="edu-year">{edu.year}</div>
                      </div>
                      <p className="edu-institution">{edu.institution}</p>
                      {edu.description && (
                        <p className="edu-description">{edu.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="resume-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <span className="title-icon">💼</span>
                    Work Experience
                  </h3>
                </div>
                <div className="card-content">
                  <div className="experience-timeline">
                    {portfolio.experience.map((exp, index) => (
                      <div key={index} className="experience-item modern-exp">
                        <div className="exp-header">
                          <div className="exp-info">
                            <h4 className="exp-role">{exp.role}</h4>
                            <p className="exp-company">{exp.company}</p>
                            <div className="exp-date-range">
                              <span className="start-date">{exp.startDate}</span>
                              <span className="date-separator">—</span>
                              <span className="end-date">{exp.endDate}</span>
                            </div>
                          </div>
                        </div>
                        <ul className="exp-highlights">
                          {exp.highlights.map((highlight, hIndex) => (
                            <li key={hIndex} className="highlight-item">
                              {highlight}
                            </li>
                          ))}
                        </ul>
                        {exp.skills && exp.skills.length > 0 && (
                          <div className="exp-skills">
                            <h5 className="skills-title">Skills Used:</h5>
                            <div className="exp-skill-tags">
                              {exp.skills.map((skill, sIndex) => (
                                <span key={sIndex} className="exp-skill-tag">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="resume-card">
                <div className="card-header">
                  <h3 className="card-title">
                    <span className="title-icon">🛠️</span>
                    Technical Skills
                  </h3>
                </div>
                <div className="card-content">
                  <div className="skills-grid">
                    {portfolio.skills.map((skillGroup, index) => (
                      <div key={index} className="skill-category">
                        <h4 className="skill-title">{skillGroup.group}</h4>
                        <div className="skill-tags">
                          {skillGroup.items.map((skill, sIndex) => (
                            <span key={sIndex} className="skill-tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="resume-footer modern-footer">
            <div className="footer-actions">
              <button className="action-btn primary" onClick={() => window.print()}>
                <span className="btn-icon">🖨️</span>
                <span>Print Resume</span>
              </button>
              <a href="/resume.md" className="action-btn secondary" download="resume.md">
                <span className="btn-icon">📥</span>
                <span>Download MD</span>
              </a>
            </div>
            <p className="footer-note">
              Generated on {new Date().toLocaleDateString()} • Last updated recently
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}
