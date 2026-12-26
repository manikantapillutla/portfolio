import { useState } from 'react'
import { portfolio } from '../data/portfolio'

export function Contact() {
  const [status, setStatus] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      setStatus('Email copied to clipboard.')
    } catch {
      setStatus('Could not copy automatically. Select the email address to copy it.')
    }
  }
  return (
    <section id="contact" className="container section contact-section" aria-labelledby="contact-heading">
      <div className="contact-panel">
        <div><h2 id="contact-heading">Let’s connect.</h2><p>{portfolio.availableFor}. I’m happy to discuss Java development, backend engineering and full-stack projects.</p></div>
        <div className="contact-methods">
          <a className="email-address" href={'mailto:' + portfolio.email}>{portfolio.email}</a>
          <div className="button-row"><a href={'mailto:' + portfolio.email} className="button button-light">Email me ↗</a><button type="button" className="button button-on-dark" onClick={copyEmail}>Copy email</button><a className="button button-on-dark" href={portfolio.github} target="_blank" rel="noreferrer">GitHub ↗</a></div>
          <p aria-live="polite" className="contact-status">{status}</p>
        </div>
      </div>
    </section>
  )
}
