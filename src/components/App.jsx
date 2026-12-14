import { AuthProvider } from "../context/AuthContext.jsx"
import { CarritoProvider } from "../context/CarritoContext.jsx"
import AppRouter from "../routes/AppRouter.jsx"
import Footer from "./Footer/Footer.jsx";

export default function App() {
  return (
    <AuthProvider>
      <CarritoProvider>
        <AppRouter />
          <Footer />
      </CarritoProvider>
    </AuthProvider>
  )
}

