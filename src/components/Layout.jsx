import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Cart from './Cart'

function Layout() {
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

export default Layout
