import { Outlet } from 'react-router-dom'
import Header from "./Header/Header.jsx"
import Footer from "./Footer/Footer.jsx"
import Cart from './Cart'

export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      {/* TODO: mostrar el carrito solo en Home y BookDetail */}
      <Cart />
      <Footer />
    </>
  )
}

