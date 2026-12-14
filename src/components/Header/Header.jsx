import { Link, NavLink } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext.jsx";
import "./Header.css";

export default function Header({ hasCarrito }) {
  const { totalItems, openCarrito } = useCarrito();

  return (
    <header className="header">
      <Link to="/home">Relatos de Papel</Link>
      <div>
        <NavLink to="/profile">Usuario</NavLink>
        {hasCarrito && (
          <button type="button" onClick={openCarrito}>
            Carrito <span>{totalItems}</span>
          </button>
        )}
      </div>
    </header>
  );
}
