import { useState, useEffect } from 'react'
import ankitResume from '../assets/ankit_resume.pdf'

const links = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '1rem 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(5,8,16,0.95)' : 'rgba(5,8,16,0.7)',
      backdropFilter: 'blur(16px)',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.3s',
    }}>
      <div
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        style={{
          fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.3rem',
          background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text', cursor: 'pointer',
        }}
      >AC.</div>

      {/* Desktop links */}
      <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0 }}
        className="desktop-nav">
        {links.map(l => (
          <li key={l}>
            <button onClick={() => scrollTo(l)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'DM Mono, monospace', fontSize: '0.78rem',
                color: 'var(--muted)', letterSpacing: '0.05em',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--cyan)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >{l}</button>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <a href={ankitResume} download="Ankit_Choubey_Resume.pdf"
          style={{
            background: 'transparent', border: '1px solid var(--border2)',
            color: 'var(--text)', padding: '0.4rem 1rem', borderRadius: '6px',
            fontSize: '0.78rem', cursor: 'pointer', fontFamily: 'DM Mono, monospace',
            letterSpacing: '0.05em', textDecoration: 'none', transition: 'all 0.2s',
          }}
          onMouseEnter={e => { e.target.style.borderColor = 'var(--cyan)'; e.target.style.color = 'var(--cyan)' }}
          onMouseLeave={e => { e.target.style.borderColor = 'var(--border2)'; e.target.style.color = 'var(--text)' }}
        >Resume ↓</a>

        <button onClick={() => scrollTo('Contact')}
          style={{
            background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
            color: '#050810', padding: '0.45rem 1.1rem', borderRadius: '6px',
            fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', border: 'none',
            fontFamily: 'DM Mono, monospace', letterSpacing: '0.05em', transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}
        >Let's Talk</button>
      </div>

      <style>{`
        @media(max-width: 768px) { .desktop-nav { display: none !important; } }
      `}</style>
    </nav>
  )
}
