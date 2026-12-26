import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid">
        <div className="about-copy">{portfolio.about.map(p => <p key={p}>{p}</p>)}</div>
        <div className="education"><h3>Education</h3>{portfolio.education.map(e => <div key={e.degree}><h4>{e.degree}</h4><p>{e.institution}</p></div>)}</div>
      </div>
    </Section>
  )
}
