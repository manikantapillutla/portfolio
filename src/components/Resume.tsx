export function Resume() {
  const pdf = import.meta.env.BASE_URL + 'Manikanta_Pillutla_Resume.pdf'
  return (
    <section className="container section resume-section" id="resume" aria-labelledby="resume-heading">
      <div className="resumebar">
        <div><h2 id="resume-heading">Resume</h2><p>Download my latest resume with employment dates, education, technical skills and project experience.</p></div>
        <div className="button-row">
          <a className="button button-primary" href={pdf} download="Manikanta_Pillutla_Resume.pdf">Download PDF ↓</a>
          <a className="button button-outline" href={pdf} target="_blank" rel="noreferrer">View PDF ↗</a>
        </div>
      </div>
    </section>
  )
}
