import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Professional experience" hint="Professional and independent software development.">
      <div className="experience-list">{portfolio.experience.map(e =>
        <article className="experience-item" key={e.role}>
          <div className="experience-meta"><h3>{e.role}</h3><p>{e.company}</p></div>
          <div><ul className="experience-highlights">{e.highlights.map(h => <li key={h}>{h}</li>)}</ul>
          <div className="tags">{e.skills.map(s => <span className="tag" key={s}>{s}</span>)}</div></div>
        </article>
      )}</div>
    </Section>
  )
}
