import { Link, NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import '../../Styles/Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav className="navbar">

        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">📄</span>
          <span>NextCV</span>
        </Link>

        {/* Desktop Links */}
        <ul className="navbar-links">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><NavLink to="/builder">Builder</NavLink></li>
          <li><NavLink to="/ats-checker">ATS Checker</NavLink></li>
          <li><NavLink to="/internship-checker">Internship</NavLink></li>
          <li>
            <NavLink to="/latex-editor" className="navbar-cta">
              LaTeX Editor
            </NavLink>
          </li>
        </ul>

        {/* Hamburger - only on mobile */}
        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <NavLink to="/"                   onClick={closeMenu}>🏠 Home</NavLink>
        <NavLink to="/dashboard"          onClick={closeMenu}>📊 Dashboard</NavLink>
        <NavLink to="/builder"            onClick={closeMenu}>✏️ Builder</NavLink>
        <NavLink to="/ats-checker"        onClick={closeMenu}>🎯 ATS Checker</NavLink>
        <NavLink to="/internship-checker" onClick={closeMenu}>🔍 Internship</NavLink>
        <NavLink to="/latex-editor"       onClick={closeMenu}>⚡ LaTeX Editor</NavLink>
      </div>
    </>
  )
}

export default Navbar