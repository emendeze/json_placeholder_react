import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive ? 'navbar-link active' : 'navbar-link'

  return (
    <header className="navbar">
      <nav className="container navbar-inner" aria-label="Navegación principal">
        <Link to="/" className="navbar-brand">
          App JSONPlaceholder
        </Link>

        <ul className="navbar-links">
          <li>
            <NavLink to="/" end className={getLinkClass}>
              Inicio
            </NavLink>
          </li>
          <li>
            <NavLink to="/usuarios" className={getLinkClass}>
              Usuarios
            </NavLink>
          </li>
          <li>
            <NavLink to="/publicaciones" className={getLinkClass}>
              Publicaciones
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
