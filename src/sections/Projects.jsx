import { projects } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '6rem 2rem', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <span className="section-tag">// 04. projects</span>
        <h2 className="section-title">Things I've <span className="gradient-text">Built</span></h2>
        <p className="section-desc">A selection of projects spanning AI, full-stack development, and developer tooling.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
          gap: '1.5rem',
        }}>
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project: p, delay }) {
  const ref = useScrollReveal()

  return (
    <div ref={ref} style={{
      opacity: 0, transform: 'translateY(30px)',
      transition: `opacity 0.7s ${delay}s, transform 0.7s ${delay}s`,
      background: 'var(--card)', border: '1px solid var(--border)',
      borderRadius: 16, overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      transition: `border-color 0.3s, transform 0.3s, box-shadow 0.3s`,
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(0,229,255,0.35)'
        e.currentTarget.style.transform = 'translateY(-7px)'
        e.currentTarget.style.boxShadow = '0 24px 48px rgba(0,0,0,0.45)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      {/* Banner */}
      <div style={{
        height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: p.gradient, position: 'relative', overflow: 'hidden',
      }}>
        {p.featured && (
          <div style={{
            position: 'absolute', top: 12, right: 12,
            background: 'rgba(0,229,255,0.15)', border: '1px solid rgba(0,229,255,0.3)',
            padding: '0.2rem 0.6rem', borderRadius: 50,
            fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: 'var(--cyan)',
          }}>Featured</div>
        )}
        <span style={{ fontSize: '3.5rem', filter: 'drop-shadow(0 0 20px rgba(0,229,255,0.25))' }}>{p.icon}</span>
      </div>

      {/* Body */}
      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.6rem', color: 'var(--text)' }}>
          {p.title}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '1rem', flex: 1 }}>
          {p.desc}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.2rem' }}>
          {p.tags.map(t => (
            <span key={t} style={{
              background: 'rgba(68,136,255,0.08)', border: '1px solid rgba(68,136,255,0.2)',
              padding: '0.2rem 0.6rem', borderRadius: 4,
              fontFamily: 'DM Mono, monospace', fontSize: '0.67rem', color: '#7ba7ff',
            }}>{t}</span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: 'var(--cyan)', textDecoration: 'none', transition: 'opacity 0.2s' }}
            onMouseEnter={e => e.target.style.opacity = '0.65'}
            onMouseLeave={e => e.target.style.opacity = '1'}
          >⬡ GitHub</a>
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: 'var(--cyan)', textDecoration: 'none', transition: 'opacity 0.2s' }}
              onMouseEnter={e => e.target.style.opacity = '0.65'}
              onMouseLeave={e => e.target.style.opacity = '1'}
            >↗ Live Demo</a>
          )}
        </div>
      </div>
    </div>
  )
}
