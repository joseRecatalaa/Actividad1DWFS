import { Link } from 'react-router-dom'
import "./Header.css"

export default function Header() {
  return (
    <header className="header">
      <Link to="/home">Relatos de Papel</Link>
      {/* TODO: navegación, usuario, botón carrito */}
    </header>
  )
}

