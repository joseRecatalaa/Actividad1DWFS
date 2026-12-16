import { Routes, Route } from 'react-router-dom'
import Layout from '../components/Layout'
import ProtectedRoute from '../components/ProtectedRoute'
import Landing from "../views/Landing/Landing.jsx"
import Login from "../views/Login/Login.jsx"
import Home from "../views/Home/Home.jsx";
import BookDetail from "../views/BookDetail/BookDetail.jsx";
import Checkout from '../views/Checkout/Checkout.jsx'
import Profile from "../views/Profile/Profile.jsx"
import NotFound from '../views/NotFound/NotFound.jsx'

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />

            <Route element={<Layout />}>
                <Route path="/login" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/books/:bookId" element={<BookDetail />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/profile" element={<Profile />} />
                </Route>

                {/* Cualquier ruta desconocida muestra el 404 con la cabecera, para poder seguir navegando */}
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    )
}

