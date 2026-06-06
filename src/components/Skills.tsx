import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function Skills() {
  return (
    <Section id="skills" title="Skills" hint="Java Full Stack Technologies">
      <div className="grid3 skillsGrid skills-enhanced">
        {portfolio.skills.map((g, index) => (
          <div 
            key={g.group} 
            className="card skillCard" 
            style={{ 
              animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              padding: 20
            }}
          >
            <h3 className="skillGroup" style={{ fontSize: '1.1rem', marginBottom: 16 }}>
              {g.group}
            </h3>
            <div className="tags" style={{ gap: 8 }}>
              {g.items.map((s, sIndex) => (
                <span 
                  key={s} 
                  className="tag skillTag" 
                  style={{ 
                    animation: `fadeInUp 0.6s ease-out ${(index * 0.1) + (sIndex * 0.05)}s both`,
                    opacity: 0
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

