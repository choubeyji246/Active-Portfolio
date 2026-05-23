import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { num: '2+',  label: 'Years of Experience' },
  { num: '25%', label: 'Delivery Speed Boost' },
  { num: '15+', label: 'Projects Delivered' },
  { num: '20+', label: 'Technologies Mastered' },
]

const tags = [
  'AEM / CMS', 'Micro-frontends', 'GenAI Integration',
  'REST API Design', 'React Native', 'JWT Auth', 'RAG Pipelines',
  'Redux', 'React Query', 'AG Grid',
]

export default function About() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  return (
    <section id="about" style={{ padding: '6rem 2rem', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <span className="section-tag">// 01. about me</span>
        <h2 className="section-title">
          Building the <span className="gradient-text">Future</span>,<br />
          One Component at a Time
        </h2>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '3rem', alignItems: 'start',
        }} className="about-grid">

          {/* Left text */}
          <div ref={leftRef} style={{
            opacity: 0, transform: 'translateY(30px)',
            transition: 'opacity 0.7s, transform 0.7s',
          }}>
            {[
              <>I'm a <strong style={{ color: 'var(--text)' }}>Full Stack Developer</strong> with 2+ years of experience building scalable web applications for enterprise environments. Currently at <strong style={{ color: 'var(--text)' }}>Ncompass, Chennai</strong>, I work across the entire stack — from React micro-frontends to Spring Boot microservices.</>,
              <>My passion lies in architecting <strong style={{ color: 'var(--text)' }}>performant, modular systems</strong> — whether that's optimizing React Query caching strategies, integrating GenAI pipelines with OpenAI APIs, or migrating legacy systems to modern cloud-native stacks on AWS.</>,
              <>I hold a <strong style={{ color: 'var(--text)' }}>B.Tech in Computer Science</strong> from GIET University, Odisha with an 8.32 CGPA. I'm always exploring the intersection of AI and scalable software engineering.</>,
            ].map((p, i) => (
              <p key={i} style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>{p}</p>
            ))}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.5rem' }}>
              {tags.map(t => (
                <span key={t} style={{
                  background: 'rgba(0,229,255,0.06)', border: '1px solid rgba(0,229,255,0.15)',
                  padding: '0.3rem 0.75rem', borderRadius: 6,
                  fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: 'var(--cyan)', letterSpacing: '0.05em',
                }}>{t}</span>
              ))}
            </div>
          </div>

          {/* Right stats */}
          <div ref={rightRef} style={{
            opacity: 0, transform: 'translateY(30px)',
            transition: 'opacity 0.7s 0.15s, transform 0.7s 0.15s',
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem',
          }}>
            {stats.map(s => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width: 768px) { .about-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}

function StatCard({ num, label }) {
  return (
    <div style={{
      background: 'var(--card)', border: '1px solid var(--border)',
      borderRadius: 12, padding: '1.4rem',
      transition: 'border-color 0.3s, transform 0.3s',
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,229,255,0.3)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div style={{
        fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800,
        background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
      }}>{num}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.3rem' }}>{label}</div>
    </div>
  )
}
