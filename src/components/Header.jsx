import { Link } from 'react-router-dom'

function Header() {
  return (
    <header>
      <Link to="/home">Relatos de Papel</Link>
      {/* TODO: navegación, usuario, botón carrito */}
    </header>
  )
}

export default Header
