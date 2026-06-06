import { useState } from 'react'
import { portfolio } from '../data/portfolio'
import { Section } from './Section'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(`Contact from ${formData.name} via Portfolio`)
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )
      const mailtoLink = `mailto:${portfolio.contact.email}?subject=${subject}&body=${body}`
      
      // Open email client
      window.location.href = mailtoLink
      
      setSubmitStatus('success')
      setFormData({ name: '', email: '', message: '' })
      
      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus('idle'), 3000)
    } catch (error) {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  return (
    <Section id="contact" title="Contact" hint="Let's Build Amazing Java Applications">
      <div className="contact-container">
        <div className="card enhanced-card contact-form-card" style={{ padding: 32, maxWidth: '600px', margin: '0 auto' }}>
          <div className="form-header">
            <h3 style={{ 
              marginTop: 0, 
              marginBottom: 16, 
              fontSize: '1.3rem',
              background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textAlign: 'center'
            }}>
              Get In Touch
            </h3>
            <p className="text" style={{ 
              margin: '0 0 24px', 
              textAlign: 'center',
              fontSize: '1.05rem',
              lineHeight: 1.6
            }}>
              {portfolio.contact.message}
            </p>
            <div className="contact-badge" style={{ margin: '0 auto 24px', display: 'inline-flex' }}>
              <span>�</span>
              <span>Available for Java Projects</span>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Your Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={5}
                className="form-textarea"
                placeholder="Tell me about your Java project or how I can help you with Spring Boot, React.js, or full-stack development..."
              />
            </div>
            
            {submitStatus === 'success' && (
              <div className="form-success">
                <span>✅</span>
                <span>Message ready! Your email client should open shortly.</span>
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="form-error">
                <span>❌</span>
                <span>Something went wrong. Please try again.</span>
              </div>
            )}
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="form-submit-btn"
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <span>📤</span>
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
          
          <div className="form-footer">
            <div className="contact-methods-inline">
              <div className="contact-method-inline">
                <span>📧</span>
                <span>Email</span>
              </div>
              <div className="contact-method-inline">
                <span>💼</span>
                <span>LinkedIn</span>
              </div>
              <div className="contact-method-inline">
                <span>🔧</span>
                <span>GitHub</span>
              </div>
            </div>
            <p className="muted" style={{ margin: '16px 0 0', fontSize: '0.85rem', textAlign: 'center' }}>
              📝 This will open your email client with the message pre-filled
            </p>
            <p className="muted" style={{ margin: '8px 0 0', fontSize: '0.85rem', textAlign: 'center' }}>
              ⚡ I typically respond within 24-48 hours
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

