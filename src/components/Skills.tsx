import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function Skills() {
  return (
    <Section id="skills" title="Technical toolkit" hint="Technologies I use across backend services, web interfaces, data and delivery.">
      <div className="skills-grid">{portfolio.skills.map(g => <article className="skill-card" key={g.group}><h3>{g.group}</h3><div className="tags">{g.items.map(s => <span className="tag" key={s}>{s}</span>)}</div></article>)}</div>
    </Section>
  )
}
