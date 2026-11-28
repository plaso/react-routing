import { NavLink } from 'react-router'

function Navbar() {
  return (
    <nav className="Navbar">
      <NavLink to="/">🎬 Inicio</NavLink>
      <NavLink to="/peliculas">Películas</NavLink>
      <NavLink to="/sobre-nosotros">Sobre nosotros</NavLink>
    </nav>
  )
}

export default Navbar