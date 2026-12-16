import styles from "./Login.module.css"
import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx"

export default function Login() {
    const { user, login, isLoading, error, clearError } = useAuth();
    const location = useLocation();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => () => clearError(), [clearError]);

    if (user) {
        const from = location.state?.from || "/profile";
        return <Navigate to={from} replace />
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        await login(email, password);
    };

    return (
        <div className={styles.login}>
            <section>
                <h1>Iniciar sesión</h1>
                <p>Accede a tu cuenta para comprar y ver tus pedidos.</p>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label>
                            Correo Electrónico
                            <input type="email" id="email" name="email" autoComplete="email" placeholder="Email" required
                                   value={email} onChange={(e) => { if (error) clearError(); setEmail(e.target.value); }} />
                        </label>
                        <label>
                            Contraseña
                            <input type="password" id="password" name="password" autoComplete="current-password" placeholder="Contraseña" required
                                   value={password} onChange={(e) => { if (error) clearError(); setPassword(e.target.value); }} />
                        </label>
                    </div>
                    {error && <p role="alert">{error}</p>}
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
                    </button>
                </form>
            </section>
        </div>
    )
}
