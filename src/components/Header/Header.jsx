import { Link, NavLink } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import styles from "./Header.module.css";

export default function Header({ hasCarrito }) {
  const { totalItems, openCarrito } = useCarrito();
  const { user, isAuthenticated } = useAuth();

  return (
    <header className={styles.header}>
      <Link to="/home">Relatos de Papel</Link>
      <div>
        <NavLink to="/home">Catálogo</NavLink>
        {isAuthenticated ? (
          <NavLink to="/profile">Hola, {user.nombre}</NavLink>
        ) : (
          <NavLink to="/login">Iniciar sesión</NavLink>
        )}
        {hasCarrito && (
          <button type="button" onClick={openCarrito}>
            Carrito <span>{totalItems}</span>
          </button>
        )}
      </div>
    </header>
  );
}
