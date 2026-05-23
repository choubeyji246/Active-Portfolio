import { useTypewriter } from '../hooks/useTypewriter'
import ankitPhoto from '../assets/ankit.jpg'
import ankitResume from '../assets/ankit_resume.pdf'

const roles = [
  'Full Stack Developer',
  'Frontend Engineer',
  'React Specialist',
  'Backend Developer',
  'GenAI Integrator',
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
          background: 'var(--cyan)', top: -150, left: -150,
          filter: 'blur(100px)', opacity: 0.15,
        }} />
        <div style={{
          position: 'absolute', width: 450, height: 450, borderRadius: '50%',
          background: 'var(--purple)', bottom: -80, right: -100,
          filter: 'blur(100px)', opacity: 0.15,
        }} />
        <div style={{
          position: 'absolute', width: 350, height: 350, borderRadius: '50%',
          background: 'var(--blue)', top: '45%', left: '48%',
          transform: 'translate(-50%,-50%)', filter: 'blur(80px)', opacity: 0.12,
        }} />
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,229,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,229,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div style={{
        maxWidth: 1100, margin: '0 auto', width: '100%',
        display: 'grid', gridTemplateColumns: '1fr auto',
        gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1,
      }}>
        {/* Left Content */}
        <div>
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.2)',
            padding: '0.35rem 0.9rem', borderRadius: 50,
            fontFamily: 'DM Mono, monospace', fontSize: '0.72rem',
            color: 'var(--cyan)', letterSpacing: '0.1em', marginBottom: '1.5rem',
          }}>
            <span style={{
              width: 6, height: 6, background: 'var(--cyan)', borderRadius: '50%',
              animation: 'pulse-dot 2s infinite',
            }} />
            Available for opportunities
          </div>

          {/* Name */}
          <h1 style={{
            fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
            fontWeight: 800, lineHeight: 1.05, marginBottom: '0.5rem',
          }}>
            <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.6em' }}>Hi, I'm </span>
            <br />
            <span className="gradient-text">Ankit Choubey</span>
          </h1>

          {/* Typewriter */}
          <div style={{
            fontFamily: 'DM Mono, monospace', fontSize: '1.05rem',
            color: 'var(--cyan)', marginBottom: '1.25rem', letterSpacing: '0.05em',
            minHeight: '1.5rem',
          }}>
            <span className="animate-blink">{typed}</span>
          </div>

          {/* Description */}
          <p style={{
            color: 'var(--muted)', fontSize: '1rem', maxWidth: 520,
            lineHeight: 1.8, marginBottom: '2.5rem',
          }}>
            Full Stack Developer crafting high-performance web applications with{' '}
            <strong style={{ color: 'var(--text)' }}>React, Node.js, Spring Boot</strong>{' '}
            and GenAI integrations. I build products that scale.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              style={{
                background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
                color: '#050810', padding: '0.8rem 1.8rem', borderRadius: 8,
                fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', border: 'none',
                fontFamily: 'DM Sans, sans-serif', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.transform = 'translateY(-2px)'; e.target.style.opacity = '0.9' }}
              onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.opacity = '1' }}
            >View Projects →</button>

            <a href={ankitResume} download="Ankit_Choubey_Resume.pdf"
              style={{
                background: 'transparent', color: 'var(--text)',
                padding: '0.8rem 1.8rem', borderRadius: 8,
                fontWeight: 500, fontSize: '0.95rem', cursor: 'pointer',
                border: '1px solid var(--border2)', fontFamily: 'DM Sans, sans-serif',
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
                border: '1px solid var(--border)', fontFamily: 'DM Sans, sans-serif',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.target.style.color = 'var(--text)' }}
              onMouseLeave={e => { e.target.style.color = 'var(--muted)' }}
            >Let's Connect</button>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex', gap: '2.5rem', paddingTop: '2rem',
            borderTop: '1px solid var(--border)', flexWrap: 'wrap',
          }}>
            {[
              { num: '2+', label: 'Years Exp.' },
              { num: '15+', label: 'Projects Built' },
              { num: '20+', label: 'Technologies' },
              { num: '8.32', label: 'CGPA (B.Tech)' },
            ].map(s => (
              <div key={s.label}>
                <div style={{
                  fontFamily: 'Syne, sans-serif', fontSize: '1.6rem', fontWeight: 800,
                  background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                }}>{s.num}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Photo */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ position: 'relative', width: 280, height: 330 }} className="animate-float">
            {/* Glow ring */}
            <div style={{
              position: 'absolute', inset: -3,
              background: 'linear-gradient(135deg, var(--cyan), var(--blue), var(--purple))',
              borderRadius: 22, zIndex: 0, opacity: 0.8,
            }} />
            {/* Inner frame */}
            <div style={{
              position: 'absolute', inset: 3, borderRadius: 20, overflow: 'hidden',
              zIndex: 1, background: '#0d1425',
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
              padding: '0.45rem 1.1rem', borderRadius: 50,
              fontFamily: 'DM Mono, monospace', fontSize: '0.7rem',
              color: 'var(--cyan)', whiteSpace: 'nowrap', zIndex: 2,
            }}>💼 Software Dev @ Ncompass</div>
          </div>
        </div>
      </div>

      {/* Mobile: hide photo */}
      <style>{`
        @media(max-width: 768px) {
          #home > div { grid-template-columns: 1fr !important; }
          #home > div > div:last-child { display: none; }
        }
      `}</style>
    </section>
  )
}
