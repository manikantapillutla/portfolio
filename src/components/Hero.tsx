import { type RefObject } from 'react'
import { portfolio } from '../data/portfolio'
import { useReveal } from '../hooks/useReveal'
import type { SectionId } from '../sections'

type Props = {
  onNavigate: (id: SectionId) => void
}

export function Hero({ onNavigate }: Props) {
  const ref = useReveal({ rootMargin: '0px 0px -15% 0px', threshold: 0.15 })

  return (
    <header id="home" className="hero sophisticated-hero">
      <div className="hero-background">
        <div className="floating-elements">
          <div className="floating-orb orb-1"></div>
          <div className="floating-orb orb-2"></div>
          <div className="floating-orb orb-3"></div>
          <div className="floating-orb orb-4"></div>
          <div className="geometric-grid"></div>
          <div className="particle-field"></div>
        </div>
        <div className="gradient-overlay"></div>
      </div>
      
      <div className="container">
        <div ref={ref as unknown as RefObject<HTMLDivElement>} className="hero-container">
          <div className="hero-content-centered">
            <div className="hero-main-content">
              <div className="hero-badge-container">
                <div className="sophisticated-badge">
                  <div className="badge-glow"></div>
                  <div className="badge-content">
                    <span className="badge-icon">🚀</span>
                    <span className="badge-text">Available for Java Projects</span>
                  </div>
                  <div className="badge-pulse"></div>
                </div>
              </div>

              <div className="hero-title-section">
                <h1 className="hero-title-sophisticated">
                  <span className="title-line-1">Manikanta Pillutla</span>
                  <span className="title-line-2">Java Full Stack Developer</span>
                  {/* <span className="title-line-3">with 2+ Years Experience</span> */}
                </h1>
                
                <div className="title-decoration">
                  <div className="deco-line-left"></div>
                  <div className="deco-dot"></div>
                  <div className="deco-line-right"></div>
                </div>
              </div>

              <div className="hero-subtitle-section">
                <p className="hero-subtitle-sophisticated">
                  <span className="location-symbol">📍</span>
                  <span className="location-text">{portfolio.location}</span>
                  <span className="separator">•</span>
                  <span className="experience-symbol">💼</span>
                  <span className="name-text">2+ Years Experience</span>
                </p>
              </div>

              
              <div className="hero-actions-sophisticated">
                <button
                  type="button"
                  className="hero-action-btn primary-action"
                  onClick={() => onNavigate('projects')}
                >
                  <div className="btn-content">
                    <span className="btn-icon">🚀</span>
                    <span className="btn-text">View Projects</span>
                    <div className="btn-shimmer"></div>
                  </div>
                  <div className="btn-glow"></div>
                </button>
                
                <button 
                  type="button" 
                  className="hero-action-btn secondary-action" 
                  onClick={() => onNavigate('contact')}
                >
                  <div className="btn-content">
                    <span className="btn-icon">💬</span>
                    <span className="btn-text">Get In Touch</span>
                    <div className="btn-shimmer"></div>
                  </div>
                  <div className="btn-glow"></div>
                </button>
                
                {portfolio.links.secondary?.[0] && (
                  <button 
                    className="hero-action-btn tertiary-action" 
                    onClick={() => onNavigate('resume')}
                  >
                    <div className="btn-content">
                      <span className="btn-icon">📄</span>
                      <span className="btn-text">{portfolio.links.secondary[0].label}</span>
                      <div className="btn-shimmer"></div>
                    </div>
                    <div className="btn-glow"></div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

