import { useState } from 'react'
import { skills } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

const cats = ['all', 'frontend', 'backend', 'database', 'cloud', 'tools']

export default function Skills() {
  const [active, setActive] = useState('all')
  const ref = useScrollReveal()

  const filtered = active === 'all' ? skills : skills.filter(s => s.cat === active)

  return (
    <section id="skills" style={{ padding: '6rem 2rem', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <span className="section-tag">// 02. technical skills</span>
        <h2 className="section-title">The Stack I <span className="gradient-text">Master</span></h2>
        <p className="section-desc">
          From pixel-perfect frontends to distributed backend systems — my toolkit spans the entire development spectrum.
        </p>

        {/* Category filter */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '2rem' }}>
          {cats.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                background: active === cat ? 'rgba(0,229,255,0.08)' : 'transparent',
                border: `1px solid ${active === cat ? 'var(--cyan)' : 'var(--border)'}`,
                color: active === cat ? 'var(--cyan)' : 'var(--muted)',
                padding: '0.4rem 1rem', borderRadius: 6,
                fontFamily: 'DM Mono, monospace', fontSize: '0.75rem',
                cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.05em',
                textTransform: 'capitalize',
              }}
            >{cat}</button>
          ))}
        </div>

        {/* Skills grid */}
        <div ref={ref} style={{
          opacity: 0, transform: 'translateY(30px)',
          transition: 'opacity 0.7s, transform 0.7s',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
          gap: '1rem',
        }}>
          {filtered.map(skill => (
            <SkillCard key={skill.name} {...skill} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ name, icon, level }) {
  return (
    <div style={{
      background: 'var(--card)', border: '1px solid var(--border)',
      borderRadius: 12, padding: '1.1rem', display: 'flex',
      flexDirection: 'column', alignItems: 'center', gap: '0.55rem',
      textAlign: 'center', transition: 'all 0.3s', cursor: 'default',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(0,229,255,0.4)'
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,229,255,0.07)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div style={{ fontSize: '1.85rem' }}>{icon}</div>
      <div style={{ fontSize: '0.82rem', fontWeight: 500, color: 'var(--text)' }}>{name}</div>
      <div style={{ width: '100%', height: 3, background: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 2, width: `${level}%`,
          background: 'linear-gradient(90deg, var(--cyan), var(--blue))',
        }} />
      </div>
    </div>
  )
}
