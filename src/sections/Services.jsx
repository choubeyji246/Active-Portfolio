import { services } from '../data/portfolioData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Services() {
  return (
    <section id="services" style={{ padding: '6rem 2rem', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <span className="section-tag">// 05. what i do</span>
        <h2 className="section-title">My <span className="gradient-text">Expertise</span></h2>
        <p className="section-desc">End-to-end solutions across the modern development stack.</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
          gap: '1.25rem',
        }}>
          {services.map((s, i) => (
            <ServiceCard key={i} service={s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service: s, delay }) {
  const ref = useScrollReveal()

  return (
    <div ref={ref} style={{
      opacity: 0, transform: 'translateY(30px)',
      transition: `opacity 0.7s ${delay}s, transform 0.7s ${delay}s`,
      background: 'var(--card)', border: '1px solid var(--border)',
      borderRadius: 14, padding: '1.5rem',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.28)'
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(255,255,255,0.05)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{s.icon}</div>
      <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text)' }}>
        {s.title}
      </h3>
      <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.7 }}>{s.desc}</p>
    </div>
  )
}
