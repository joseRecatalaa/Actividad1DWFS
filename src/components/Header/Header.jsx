import {Link, NavLink} from 'react-router-dom'
import "./Header.css"

export default function Header() {
  return (
    <header className="header">
        <Link to="/home">Relatos de Papel</Link>
        <div>
            <NavLink to="/profile">Usuario</NavLink>
            <NavLink to="/carrito">Carrito <span>0</span></NavLink>
        </div>
      {/* TODO: navegación, usuario, botón carrito */}
    </header>
  )
}

