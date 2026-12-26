import { useState } from 'react'
import { civicConnect, portfolio, uniformStore } from '../data/portfolio'
import { Section } from './Section'
import { CivicConnectPreview } from './CivicConnectPreview'

const filters = ['All', 'Personal & learning', 'Professional'] as const

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const projects = portfolio.projects.filter(p => filter === 'All' || (filter === 'Professional' ? p.category === 'Professional work' : p.category !== 'Professional work'))
  return (
    <Section id="projects" title="Selected work" hint="Deployed systems, professional contributions and personal engineering projects.">
      <article className="featured-case">
        <div className="case-content">
          <p className="case-type"><span className="status-dot" />Live portfolio project</p>
          <h3>{civicConnect.title}</h3>
          <p className="case-subtitle">{civicConnect.subtitle}</p>
          <p>{civicConnect.description}</p>
          <ul className="feature-list">{civicConnect.features.map(f => <li key={f}>{f}</li>)}</ul>
          <div className="tags">{civicConnect.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>
          <div className="button-row">
            <a className="button button-primary" href="#civicconnect-preview">View application preview</a>
            <a className="button button-outline" href={civicConnect.live} target="_blank" rel="noreferrer">Open live app ↗</a>
            <a className="button button-outline" href={civicConnect.repository} target="_blank" rel="noreferrer">Source &amp; documentation ↗</a>
          </div>
          <p className="small-note">Independent civic-service project. The preview opens immediately, without sign-in. The live app may take time to wake and requires an account for protected features.</p>
        </div>
        <div className="case-evidence">
          <h4>Engineering &amp; verification</h4>
          <div className="metrics">{civicConnect.metrics.map(m => <div className="metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>
          <p className="small-note">Recorded V1014 backend and UI V2.2 frontend verification results; hosted migration history verified by the owner.</p>
          <div className="workflow"><h4>Complaint lifecycle</h4><div className="workflow-steps"><span>Citizen submits</span><span aria-hidden="true">↓</span><span>Manager assigns</span><span aria-hidden="true">↓</span><span>Officer resolves</span><span aria-hidden="true">↓</span><span>Citizen closes</span></div></div>
        </div>
      </article>
      <CivicConnectPreview />
      <div className="project-toolbar">
        <h3>More projects</h3>
        <div className="filters" aria-label="Filter projects">{filters.map(f => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
      </div>
      {filter !== 'Personal & learning' && (
        <article className="professional-case" aria-labelledby="uniform-store-title">
          <header className="professional-case-header">
            <div>
              <h3 id="uniform-store-title">{uniformStore.title}</h3>
              <p className="professional-role">{uniformStore.role}</p>
            </div>

          </header>
          <p className="professional-description">{uniformStore.description}</p>
          <p className="professional-architecture">{uniformStore.architecture}</p>
          <h4 className="professional-summary-title">Key contributions</h4>
          <ul className="feature-list professional-summary">
            <li>SAP order and shipment tracking, purchasing integrations and a mock SAP server for independent testing.</li>
            <li>Embroidery and checkout features, allowance rules and manager approval workflows.</li>
            <li>Reliable cart updates, resilient messaging, retryable approval notifications and sanitized logs.</li>
          </ul>
          <div className="tags professional-summary-tags">
            {['Java', 'Spring Boot', 'React', 'TypeScript', 'SAP', 'SQL Server', 'AKS'].map(t => <span className="tag" key={t}>{t}</span>)}
          </div>
          <details className="professional-extra">
            <summary>View technical details</summary>
            <div className="professional-details">
              <div>
                <h4>My contributions</h4>
                <ul className="feature-list">{uniformStore.contributions.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h4>Engineering problems solved</h4>
                <dl className="engineering-list">{uniformStore.improvements.map(item => <div key={item.challenge}><dt>{item.challenge}</dt><dd>{item.solution}</dd></div>)}</dl>
              </div>
            </div>
            <div className="project-stack">
              {uniformStore.stack.map(g => <div key={g.group}><h4>{g.group}</h4><div className="tags">{g.items.map(t => <span className="tag" key={t}>{t}</span>)}</div></div>)}
            </div>
            <p className="small-note professional-delivery">{uniformStore.delivery}</p>
          </details>
        </article>
      )}
      <div className={'project-grid' + (filter === 'All' ? ' all-grid' : filter === 'Personal & learning' ? ' personal-grid' : '')}>
        {projects.map(p => (
          <article className="project-card" key={p.title}>
            <p className="project-type">{p.category}</p>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags">{[...new Set(p.tags)].map(t => <span className="tag" key={t}>{t}</span>)}</div>
            {p.links?.map(l => <a className="text-link" key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
          </article>
        ))}
      </div>
    </Section>
  )
}
