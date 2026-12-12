import { AuthProvider } from "../context/AuthContext.jsx"
import { CartProvider } from "../context/CartContext.jsx"
import AppRouter from "../routes/AppRouter.jsx"
import Footer from "./Footer/Footer.jsx";

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppRouter />
          <Footer />
      </CartProvider>
    </AuthProvider>
  )
}

