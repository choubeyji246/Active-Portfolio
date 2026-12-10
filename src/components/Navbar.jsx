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
    <nav className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <button className="nav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        AC<span>.</span>
      </button>

      <ul className={`nav-links${menuOpen ? ' is-open' : ''}`}>
        {links.map(link => (
          <li key={link}>
            <button onClick={() => scrollTo(link)}>{link}</button>
          </li>
        ))}
        <li className="mobile-resume">
          <a href={ankitResume} download="Ankit_Choubey_Resume.pdf">Download resume ↗</a>
        </li>
      </ul>

      <div className="nav-actions">
        <a className="nav-resume" href={ankitResume} download="Ankit_Choubey_Resume.pdf">Resume <span>↗</span></a>
        <button className="nav-contact" onClick={() => scrollTo('Contact')}>Let's talk <span>↗</span></button>
      </div>

      <button
        className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(open => !open)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
      </button>
    </nav>
  )
}
