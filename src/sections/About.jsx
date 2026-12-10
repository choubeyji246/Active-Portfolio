import { useScrollReveal } from '../hooks/useScrollReveal'

const stats = [
  { num: '25%', label: 'Faster delivery at Ncompass' },
  { num: '35%', label: 'Application load-time reduction' },
  { num: '20%', label: 'Fewer production bugs' },
  { num: '2', label: 'AI products currently building' },
]

const tags = [
  'Agentic AI', 'RAG Pipelines', 'Micro-frontends',
  'FastAPI', 'OpenAI API', 'LangChain', 'AWS Lambda',
  'React Query', 'RabbitMQ', 'Redis',
]

export default function About() {
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal()

  return (
    <section id="about" style={{ padding: '6rem 2rem', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <span className="section-tag">// 01 — the person behind the products</span>
        <h2 className="section-title">
          Software with a <span className="gradient-text">point of view.</span>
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
              <>I'm a <strong style={{ color: 'var(--text)' }}>Full Stack and AI Developer</strong> who builds scalable enterprise software and practical LLM-powered systems. After working at <strong style={{ color: 'var(--text)' }}>Ncompass in Chennai</strong>, I'm now building AI applications and agents independently.</>,
              <>My work spans <strong style={{ color: 'var(--text)' }}>React micro-frontends, Node.js services, and Python APIs</strong>—plus RAG pipelines, tool-calling agents, and cloud workflows. I care about products that are useful, resilient, and thoughtfully engineered.</>,
              <>I hold a <strong style={{ color: 'var(--text)' }}>B.Tech in Computer Science and Engineering</strong> from GIET University, Odisha. Right now, I'm focused on conversational AI and document automation.</>,
            ].map((p, i) => (
              <p key={i} style={{ color: 'var(--muted)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>{p}</p>
            ))}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.5rem' }}>
              {tags.map(t => (
                <span key={t} style={{
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.13)',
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
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.32)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div style={{
        fontFamily: 'Space Grotesk, sans-serif', fontSize: '2rem', fontWeight: 700,
        background: 'linear-gradient(135deg, var(--cyan), var(--blue))',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
      }}>{num}</div>
      <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.3rem' }}>{label}</div>
    </div>
  )
}
