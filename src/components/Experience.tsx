import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Experience" hint="Professional Journey">
      <div style={{ display: 'grid', gap: 20 }}>
        {portfolio.experience.map((e, index) => (
          <div 
            key={`${e.role}-${e.company}`} 
            className="card experience-card" 
            style={{ 
              padding: 24,
              animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 className="experience-role" style={{ marginTop: 0, marginBottom: 8, fontSize: '1.15rem' }}>
                  {e.role}
                </h3>
                <p className="muted" style={{ margin: 0, fontSize: '1.05rem', fontWeight: '500' }}>
                  {e.company}
                </p>
              </div>
              <span className="experience-period" style={{ whiteSpace: 'nowrap' }}>
                {e.period}
              </span>
            </div>
            <ul className="list" style={{ marginTop: 16 }}>
              {e.highlights.map((h, hIndex) => (
                <li key={h} style={{ 
                  marginBottom: hIndex < e.highlights.length - 1 ? 8 : 0,
                  position: 'relative',
                  paddingLeft: 8
                }}>
                  {h}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

