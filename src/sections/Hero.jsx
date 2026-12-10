import { useTypewriter } from '../hooks/useTypewriter'
import ankitPhoto from '../assets/ankit.jpg'
import ankitResume from '../assets/ankit_resume.pdf'

const roles = [
  'AI Application Developer',
  'Full Stack Engineer',
  'LLM & RAG Builder',
  'Backend Developer',
]

export default function Hero() {
  const typed = useTypewriter(roles)

  return (
    <section id="home" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      padding: '6rem 2rem 4rem', position: 'relative', overflow: 'hidden',
    }}>
      {/* Animated background */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <div style={{
          position: 'absolute', width: 600, height: 600, borderRadius: '50%',
          background: 'var(--cyan)', top: -180, left: -160,
          filter: 'blur(120px)', opacity: 0.19,
        }} />
        <div style={{
          position: 'absolute', width: 450, height: 450, borderRadius: '50%',
          background: 'var(--purple)', bottom: -80, right: -100,
          filter: 'blur(120px)', opacity: 0.16,
        }} />
        <div style={{
          position: 'absolute', width: 350, height: 350, borderRadius: '50%',
          background: 'var(--blue)', top: '45%', left: '48%',
          transform: 'translate(-50%,-50%)', filter: 'blur(100px)', opacity: 0.12,
        }} />
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="hero-layout" style={{
        maxWidth: 1100, margin: '0 auto', width: '100%',
        display: 'grid', gridTemplateColumns: '1fr auto',
        gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1,
      }}>
        {/* Left Content */}
        <div>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.18)',
            padding: '0.35rem 0.9rem', borderRadius: 50,
            fontFamily: 'DM Mono, monospace', fontSize: '0.72rem',
            color: 'var(--cyan)', letterSpacing: '0.1em', marginBottom: '1.5rem',
          }}>
            <span style={{
              width: 6, height: 6, background: 'var(--cyan)', borderRadius: '50%',
              animation: 'pulse-dot 2s infinite',
            }} />
            Independent AI developer · Available for select projects
          </div>

          {/* Name */}
          <h1 style={{
            fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(3.2rem, 8vw, 7.4rem)',
            fontWeight: 700, letterSpacing: '-0.075em', lineHeight: 0.94, marginBottom: '1rem',
          }}>
            <span className="hero-hello">Hi, I’m</span>
            <br />
            <span className="gradient-text">Ankit<br className="hero-name-break" /> Choubey</span>
          </h1>

          {/* Typewriter */}
          <div style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.84rem',
            color: 'var(--cyan)', marginBottom: '1.25rem', letterSpacing: '0.02em',
            minHeight: '1.5rem',
          }}>
            <span className="animate-blink">{typed}</span>
          </div>

          {/* Description */}
          <p style={{
            color: 'var(--muted)', fontSize: '1rem', maxWidth: 520,
            lineHeight: 1.8, marginBottom: '2.5rem',
          }}>
            Full Stack and AI Developer building enterprise applications and LLM-powered systems with{' '}
            <strong style={{ color: 'var(--text)' }}>React, Node.js, FastAPI, and AWS</strong>.
            From RAG assistants to document automation, I turn complex workflows into useful products.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
                color: 'var(--accent-ink)', padding: '0.8rem 1.8rem', borderRadius: 4,
                fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', border: 'none',
                fontFamily: 'Manrope, sans-serif', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.opacity = '0.9' }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.opacity = '1' }}
            >View Projects →</button>

            <a href={ankitResume} download="Ankit_Choubey_Resume.pdf"
              style={{
                background: 'transparent', color: 'var(--text)',
                padding: '0.8rem 1.8rem', borderRadius: 8,
                fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer',
                border: '1px solid var(--border2)', fontFamily: 'Manrope, sans-serif',
                transition: 'all 0.2s', textDecoration: 'none', display: 'inline-block',
              }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--cyan)'; e.target.style.color = 'var(--cyan)' }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--border2)'; e.target.style.color = 'var(--text)' }}
            >Download Resume ↓</a>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'transparent', color: 'var(--muted)',
                padding: '0.8rem 1.8rem', borderRadius: 8,
                fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer',
                border: '1px solid var(--border)', fontFamily: 'Manrope, sans-serif',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.color = 'var(--text)' }}
              onMouseLeave={e => { e.target.style.color = 'var(--muted)' }}
            >Let's Connect</button>
          </div>

          {/* Stats */}
          <div className="hero-stats" style={{
            display: 'flex', gap: '2.5rem', paddingTop: '2rem',
            borderTop: '1px solid var(--border)', flexWrap: 'wrap',
          }}>
            {[
              { num: '25%', label: 'Faster delivery' },
              { num: '35%', label: 'Faster load time' },
              { num: '20%', label: 'Fewer prod. bugs' },
              { num: 'AI', label: 'Products in progress' },
            ].map(s => (
              <div key={s.label}>
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.6rem', fontWeight: 800,
                  background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>{s.num}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Photo */}
        <div className="hero-photo-wrap" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 280, height: 330 }} className="animate-float">
            <div style={{
              position: 'absolute', inset: 9,
              border: '1px solid var(--cyan)',
              borderRadius: 4, zIndex: 0, opacity: 0.65,
            }} />
            {/* Inner frame */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 4, overflow: 'hidden',
              zIndex: 1, background: '#0a0a0a',
            }}>
              <img
                src={ankitPhoto}
                alt="Ankit Choubey"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
              />
            </div>
            {/* Badge below */}
            <div style={{
              position: 'absolute', bottom: -18, left: '50%', transform: 'translateX(-50%)',
              background: 'var(--bg3)', border: '1px solid var(--border)',
              padding: '0.45rem 1.1rem', borderRadius: 4,
              fontFamily: 'DM Mono, monospace', fontSize: '0.7rem',
              color: 'var(--cyan)', whiteSpace: 'nowrap', zIndex: 2,
            }}>✳ Independent AI Developer</div>
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width: 768px) {
          #home > div { grid-template-columns: 1fr !important; }
          #home .hero-photo-wrap { justify-content: flex-start !important; margin-top: 1rem; }
          #home .hero-photo-wrap > div { width: 210px !important; height: 245px !important; }
        }
      `}</style>
    </section>
  )
}
