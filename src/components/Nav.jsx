import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Nav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isHome = pathname === '/'

  const handleHomeClick = (e) => {
    e.preventDefault()
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      navigate('/')
    }
  }

  const handleProjectsClick = (e) => {
    e.preventDefault()
    if (isHome) {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate('/#projects')
    }
  }

  return (
    <header className={`nav ${isHome ? 'nav--transparent' : ''}`}>
      <Link to="/" className="nav__brand">
        MK
      </Link>
      <nav className="nav__links">
        <a href="/" onClick={handleHomeClick}>
          Home
        </a>
        <a href="/#projects" onClick={handleProjectsClick}>
          Projects
        </a>
        <Link to="/about">About</Link>
      </nav>
    </header>
  )
}
