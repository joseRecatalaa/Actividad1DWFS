import "./Login.css"
import {Navigate} from "react-router-dom";
import {useAuth} from "../../context/AuthContext.jsx"

export default function Login() {
    const {user, isLoading} = useAuth;

    if(user) {
        const from = location.state?.from || "/profile";
        return <Navigate to={from} replace />
    }
  // TODO: formulario de login; si es correcto -> navigate('/profile')
        return (
            <main className="login">
                <section>
                    <h1>Iniciar sesión</h1>
                    <p>Accede a tu cuenta para comprar y ver tus pedidos.</p>
                    <form>
                        <div>
                            <label>
                                Correo Electrónico
                                <input type="email" id="email" name="email" autoComplete="email" placeholder="Email" required />
                            </label>
                            <label>
                                Contraseña
                                <input type="password" id="password" name="password" autoComplete="" placeholder="Contraseña" required />
                            </label>
                        </div>
                        <button type="submit" disabled={isLoading}>
                            {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
                        </button>
                    </form>
                </section>
            </main>
  )
}

