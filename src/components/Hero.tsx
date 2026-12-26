import { civicConnect, portfolio } from '../data/portfolio'

export function Hero() {
  return (
    <section id="home" className="container hero">
      <div className="hero-copy">
        <p className="availability"><span aria-hidden="true" />{portfolio.availableFor}</p>
        <h1>{portfolio.name.split(' ')[0]}<br />{portfolio.name.split(' ').slice(1).join(' ')}<span className="accent">.</span></h1>
        <p className="hero-role">{portfolio.headline}</p>
        <p className="hero-description">Building Java services, secure REST APIs and responsive web applications across full-time engineering and freelance projects.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
          <a className="button button-outline" href="#resume">View Resume</a>
        </div>
        <div className="hero-meta"><span>Based in {portfolio.location}</span><span aria-hidden="true">·</span><a href={portfolio.github} target="_blank" rel="noreferrer">GitHub ↗</a><span aria-hidden="true">·</span><a href={'mailto:' + portfolio.email}>Email ↗</a></div>
      </div>
      <aside className="hero-project" aria-label="Featured CivicConnect architecture">
        <div className="feature-top"><span>Featured project</span><span className="live-chip"><span aria-hidden="true" />Deployed</span></div>
        <div className="feature-title">{civicConnect.title}<span>.</span></div>
        <p>Citizen Services &amp; Grievance Management Portal</p>
        <div className="architecture" role="img" aria-label="React and TypeScript frontend, Spring Boot and Spring Security API, Neon PostgreSQL database, deployed together on Render">
          <div className="arch-row"><span className="arch-icon">UI</span><div><strong>React + TypeScript</strong><small>Role-based workspaces</small></div><span className="arch-side">Frontend</span></div>
          <div className="arch-link" aria-hidden="true">↓</div>
          <div className="arch-row arch-accent"><span className="arch-icon">API</span><div><strong>Spring Boot + Security</strong><small>REST, routing &amp; workflow</small></div><span className="arch-side">Backend</span></div>
          <div className="arch-link" aria-hidden="true">↓</div>
          <div className="arch-row"><span className="arch-icon">DB</span><div><strong>Neon PostgreSQL</strong><small>18 Flyway migrations</small></div><span className="arch-side">Database</span></div>
        </div>
        <div className="feature-bottom"><span>Docker · Render · Neon</span><a href="#civicconnect-preview">View app preview ↗</a></div>
      </aside>
    </section>
  )
}
