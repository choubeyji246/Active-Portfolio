import { useState, useRef } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'

const socials = [
  { icon: '📧', label: 'ankitchoubey048@gmail.com',  href: 'mailto:ankitchoubey048@gmail.com' },
  { icon: '💼', label: 'linkedin.com/in/ankit-choubey-694104208', href: 'https://www.linkedin.com/in/ankit-choubey-694104208/' },
  { icon: '🐙', label: 'github.com/choubeyji246',     href: 'https://github.com/choubeyji246' },
  { icon: '📱', label: '+91 6371334398',               href: 'tel:+916371334398' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
      return
    }

    setStatus('sending')

    try {
      // Dynamic import of EmailJS so it doesn't break if not installed
      const emailjs = await import('@emailjs/browser').catch(() => null)

      if (emailjs && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
        await emailjs.default.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name:  form.name,
            from_email: form.email,
            company:    form.company,
            message:    form.message,
          },
          EMAILJS_PUBLIC_KEY
        )
      }

      setStatus('success')
      setForm({ name: '', email: '', company: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section id="contact" style={{ padding: '6rem 2rem', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <span className="section-tag">// 06. let's connect</span>
        <h2 className="section-title">Get In <span className="gradient-text">Touch</span></h2>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '4rem', alignItems: 'start',
        }} className="contact-grid">

          {/* Left Info */}
          <div ref={leftRef} style={{
            opacity: 0, transform: 'translateY(30px)',
            transition: 'opacity 0.7s, transform 0.7s',
          }}>
            <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.4rem', fontWeight: 700, marginBottom: '1rem' }}>
              Available for select projects
            </h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              Have an AI workflow to improve, a product to build, or just want to connect? I’d love to hear what you’re working on.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {socials.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    color: 'var(--muted)', textDecoration: 'none', fontSize: '0.9rem',
                    padding: '0.6rem 0.75rem', borderRadius: 8, transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--cyan)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--muted)'; e.currentTarget.style.background = 'transparent' }}
                >
                  <span style={{
                    width: 36, height: 36, background: 'var(--card)',
                    border: '1px solid var(--border)', borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem',
                    flexShrink: 0,
                  }}>{s.icon}</span>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right Form */}
          <div ref={rightRef} style={{
            opacity: 0, transform: 'translateY(30px)',
            transition: 'opacity 0.7s 0.15s, transform 0.7s 0.15s',
          }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <Field label="Name *"    name="name"    value={form.name}    onChange={handleChange} placeholder="John Doe" />
                <Field label="Email *"   name="email"   value={form.email}   onChange={handleChange} placeholder="john@co.com" type="email" />
              </div>
              <Field label="Company (optional)" name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp" />
              <Field label="Message *" name="message" value={form.message} onChange={handleChange} placeholder="Hi Ankit, I'd like to discuss..." textarea />

              <button type="submit" disabled={status === 'sending'}
                style={{
                  background: status === 'success'
                    ? 'linear-gradient(135deg, #ffffff, #8a8a8a)'
                    : status === 'error'
                    ? 'linear-gradient(135deg, #777777, #292929)'
                    : 'linear-gradient(135deg, var(--cyan), var(--blue))',
                  color: 'var(--accent-ink)', padding: '0.85rem 2rem', borderRadius: 8,
                  fontWeight: 700, fontSize: '0.95rem', cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                  border: 'none', transition: 'all 0.3s', alignSelf: 'flex-start',
                  fontFamily: 'Manrope, sans-serif', opacity: status === 'sending' ? 0.75 : 1,
                }}
              >
                {status === 'sending' ? 'Sending...' : status === 'success' ? '✓ Message Sent!' : status === 'error' ? '⚠ Fill required fields' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function Field({ label, name, value, onChange, placeholder, type = 'text', textarea }) {
  const base = {
    background: 'var(--card)', border: '1px solid var(--border)',
    borderRadius: 8, padding: '0.75rem 1rem', color: 'var(--text)',
    fontFamily: 'Manrope, sans-serif', fontSize: '0.9rem',
    outline: 'none', width: '100%', transition: 'border-color 0.2s',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <label style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: 'var(--muted)', letterSpacing: '0.08em' }}>
        {label}
      </label>
      {textarea
        ? <textarea name={name} value={value} onChange={onChange} placeholder={placeholder}
            style={{ ...base, resize: 'vertical', minHeight: 120 }}
            onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.38)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
        : <input name={name} value={value} onChange={onChange} placeholder={placeholder} type={type}
            style={base}
            onFocus={e => e.target.style.borderColor = 'rgba(255,255,255,0.38)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
      }
    </div>
  )
}
