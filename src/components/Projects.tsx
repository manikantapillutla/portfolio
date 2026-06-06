import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function Projects() {
  return (
    <Section id="projects" title="Projects" hint="Java Full Stack Applications">
      <div className="grid3">
        {portfolio.projects.map((p, index) => (
          <article 
            key={p.title} 
            className="card projCard project-card-enhanced" 
            style={{ 
              padding: 24,
              animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
            }}
          >
            <h3 className="projTitle project-title-enhanced" style={{ fontSize: '1.15rem', marginBottom: 12 }}>
              {p.title}
            </h3>
            <p className="projDesc" style={{ lineHeight: 1.6, marginBottom: 16, fontSize: '1.05rem' }}>
              {p.description}
            </p>
            <div className="tags" style={{ marginBottom: 16, gap: 6 }}>
              {p.tags.map((t, tIndex) => (
                <span 
                  key={t} 
                  className="tag" 
                  style={{ 
                    animation: `fadeInUp 0.6s ease-out ${(index * 0.1) + (tIndex * 0.05)}s both`,
                    opacity: 0,
                    background: t.includes('Java') || t.includes('Spring') ? 'rgba(167, 139, 250, 0.1)' : 'rgba(255, 255, 255, 0.04)',
                    borderColor: t.includes('Java') || t.includes('Spring') ? 'rgba(167, 139, 250, 0.3)' : 'rgba(255, 255, 255, 0.14)',
                    color: t.includes('Java') || t.includes('Spring') ? '#c4b5fd' : 'rgba(255, 255, 255, 0.72)'
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            {p.links?.length ? (
              <div className="projLinks" style={{ gap: 10 }}>
                {p.links.map((l) => (
                  <a 
                    key={l.label} 
                    className="btn project-link-enhanced" 
                    href={l.href} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{ padding: '8px 16px' }}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  )
}

