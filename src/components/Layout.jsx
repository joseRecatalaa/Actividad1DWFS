import { Outlet, useLocation } from "react-router-dom";
import { useCarrito } from "../context/CarritoContext.jsx";
import Header from "./Header/Header.jsx";
import Carrito from "./Carrito/Carrito.jsx";

export default function Layout() {
  const { pathname } = useLocation();
  const { isCarritoOpen } = useCarrito();

  // El carrito solo está disponible en Home y en la vista de libro
  const hasCarrito = pathname === "/home" || pathname.startsWith("/books/");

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
