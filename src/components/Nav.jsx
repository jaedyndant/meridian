import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/expeditions', label: 'Expeditions' },
  { to: '/research', label: 'Research' },
  { to: '/vessel', label: 'Vessel' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const [prevPathname, setPrevPathname] = useState(location.pathname)

  // Close the mobile menu on any route change, including browser back/forward
  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname)
    setMobileOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <Link to="/" className="nav__logo">MERIDIAN</Link>
        <ul className="nav__links nav__links--desktop">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`nav__link ${location.pathname === l.to ? 'nav__link--active' : ''}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          className={`nav__hamburger ${mobileOpen ? 'nav__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>
      <div className={`nav__mobile-panel ${mobileOpen ? 'nav__mobile-panel--open' : ''}`}>
        <ul className="nav__links">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`nav__link ${location.pathname === l.to ? 'nav__link--active' : ''}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
