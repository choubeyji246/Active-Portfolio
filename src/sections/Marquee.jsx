import { marqueeItems } from '../data/portfolioData'

export default function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems]

  return (
    <div style={{
      overflow: 'hidden', padding: '1.25rem 0',
      background: 'var(--bg2)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        display: 'flex', gap: '2.5rem',
        animation: 'marquee 22s linear infinite',
        whiteSpace: 'nowrap', width: 'max-content',
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.8rem',
            color: 'var(--muted)', letterSpacing: '0.1em',
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
          }}>
            {item}
            <span style={{ color: 'var(--cyan)', opacity: 0.4 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
