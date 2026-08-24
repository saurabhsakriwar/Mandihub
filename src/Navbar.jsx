import './Navbar.css'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'For Retailers', href: '#retailers' },
  { label: 'Deals', href: '#deals' },
  { label: 'Credit', href: '#credit' },
  { label: 'About', href: '#about' },
]

// Mandi brand mark — M lettermark in cardinal red
function MandiMark({ size = 36 }) {
  return (
    <div className="navbar__logo-icon" style={{ width: size, height: size }}>
      M
    </div>
  )
}

export default function Navbar({ mode, setMode }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container navbar__inner">
        {/* Logo */}
        <a href="#" className="navbar__logo" aria-label="Mandi Home">
          <MandiMark size={38} />
          <span className="navbar__logo-word">Mandi</span>
        </a>

        {/* Desktop Nav */}
        <ul className="navbar__links" role="list">
          {navLinks.map(l => (
            <li key={l.label}>
              <a href={l.href} className="navbar__link">{l.label}</a>
            </li>
          ))}
        </ul>

        {/* Mode Toggle + CTA */}
        <div className="navbar__actions">
          <div className="mode-toggle" id="mode-toggle" role="group" aria-label="Select mode">
            <button
              className={`mode-btn ${mode === 'customer' ? 'active' : ''}`}
              onClick={() => setMode('customer')}
              aria-pressed={mode === 'customer'}
              id="nav-customer-btn"
            >
              🛍️ Customer
            </button>
            <button
              className={`mode-btn ${mode === 'retailer' ? 'active' : ''}`}
              onClick={() => setMode('retailer')}
              aria-pressed={mode === 'retailer'}
              id="nav-retailer-btn"
            >
              🏪 Retailer
            </button>
          </div>
          <a href="#get-started" id="nav-cta" className="btn btn-primary btn-sm">
            Get Started →
          </a>
        </div>

        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          id="hamburger-btn"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <ul role="list">
          {navLinks.map(l => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="mobile-mode-toggle" role="group" aria-label="Select mode">
          <button
            className={`mode-btn ${mode === 'customer' ? 'active' : ''}`}
            onClick={() => { setMode('customer'); setMenuOpen(false) }}
          >🛍️ Customer</button>
          <button
            className={`mode-btn ${mode === 'retailer' ? 'active' : ''}`}
            onClick={() => { setMode('retailer'); setMenuOpen(false) }}
          >🏪 Retailer</button>
        </div>
        <a
          href="#get-started"
          className="btn btn-primary btn-lg"
          style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }}
          onClick={() => setMenuOpen(false)}
          id="mobile-cta"
        >
          Get Started →
        </a>
      </div>
    </nav>
  )
}
