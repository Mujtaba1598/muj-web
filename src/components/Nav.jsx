import { Link, useLocation } from 'react-router-dom'

export default function Nav() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <header className={`nav ${isHome ? 'nav--transparent' : ''}`}>
      <Link to="/" className="nav__brand">
        MK
      </Link>
      <nav className="nav__links">
        <Link to="/#projects">Projects</Link>
        <Link to="/about">About</Link>
        <a href="mailto:khataba@umich.edu">Contact</a>
      </nav>
    </header>
  )
}
