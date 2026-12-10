import { experience } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '6rem 2rem', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <span className="section-tag">// 03 — selected experience</span>
        <h2 className="section-title">Where I've <span className="gradient-text">Shipped</span></h2>
        <p className="section-desc">From enterprise platforms to independent AI products, building systems that solve real workflow problems.</p>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: '2rem' }}>
          {/* Vertical line */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: 1,
            background: 'linear-gradient(180deg, var(--cyan), var(--blue), transparent)',
          }} />

          {experience.map((exp, i) => (
            <ExpItem key={i} exp={exp} delay={i * 0.15} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExpItem({ exp, delay }) {
  const ref = useScrollReveal()

  return (
    <div ref={ref} style={{
      position: 'relative', marginBottom: '2.5rem', paddingLeft: '2rem',
      opacity: 0, transform: 'translateY(30px)',
      transition: `opacity 0.7s ${delay}s, transform 0.7s ${delay}s`,
    }}>
      {/* Dot */}
      <div style={{
        position: 'absolute', left: '-2.4rem', top: '0.35rem',
        width: 12, height: 12, borderRadius: '50%',
        background: exp.color,
        boxShadow: `0 0 12px ${exp.color}`,
      }} />

      <div style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 14, padding: '1.75rem', transition: 'border-color 0.3s',
      }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
      >
        {/* Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', marginBottom: '1.1rem', flexWrap: 'wrap', gap: '0.5rem',
        }}>
          <div>
            <div style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>
              {exp.role}
            </div>
            <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.8rem', color: 'var(--cyan)', marginTop: '0.2rem' }}>
              {exp.company} · {exp.location}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{
              background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)',
              padding: '0.25rem 0.75rem', borderRadius: 50,
              fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: 'var(--muted)',
            }}>{exp.duration}</span>
            <span style={{
              background: exp.type === 'Full-time' ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${exp.type === 'Full-time' ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)'}`,
              padding: '0.2rem 0.65rem', borderRadius: 50,
              fontFamily: 'DM Mono, monospace', fontSize: '0.68rem',
              color: exp.type === 'Full-time' ? 'var(--cyan)' : 'var(--blue)',
            }}>{exp.type}</span>
          </div>
        </div>

        {/* Points */}
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {exp.points.map((p, i) => (
            <li key={i} style={{
              fontSize: '0.9rem', color: 'var(--muted)',
              paddingLeft: '1.3rem', position: 'relative', lineHeight: 1.7,
            }}>
              <span style={{ position: 'absolute', left: 0, color: 'var(--cyan)' }}>▸</span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
