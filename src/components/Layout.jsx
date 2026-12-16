import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext.jsx";
import Header from "./Header/Header.jsx";
import Carrito from "./Carrito/Carrito.jsx";

export default function Layout() {
  const { pathname } = useLocation();
  const { isCarritoOpen, closeCarrito } = useCarrito();

  // El carrito solo está disponible en Home y en la vista de libro
  const hasCarrito = pathname === "/home" || pathname.startsWith("/books/");

  // Al cambiar de ruta: la nueva vista empieza arriba y el carrito se cierra,
  // para que no vuelva a aparecer abierto al regresar (p. ej. con "Atrás")
  useEffect(() => {
    window.scrollTo(0, 0);
    closeCarrito();
  }, [pathname, closeCarrito]);

  return (
    <>
      <Header hasCarrito={hasCarrito} />
      <main>
        <Outlet />
      </main>
      {hasCarrito && isCarritoOpen && <Carrito />}
    </>
  );
}
