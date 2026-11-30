import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <NavLink to="/" className="brand"><span className="brand-mark">C</span> CineScope</NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Movies</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/about">About</NavLink>
        </div>
      </nav>
    </header>
  )
}