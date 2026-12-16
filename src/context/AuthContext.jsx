import { createContext, startTransition, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { users } from "../data/users.js";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useLocalStorage("user", null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const logoutTimerRef = useRef(null);
    const navigate = useNavigate();

    const clearError = useCallback(() => setError(""), []);

    useEffect(() => {
        return () => {
            if (logoutTimerRef.current) {
                clearTimeout(logoutTimerRef.current);
            }
        };
    }, []);

    const login = async (email, password) => {
        setIsLoading(true);
        setError("");

        const normalizedEmail = email.trim().toLowerCase();

        if (!normalizedEmail || !password.trim()) {
            setIsLoading(false);
            setError("Email y contraseña son obligatorios");
            return { success: false };
        }

        try {
            // Simular petición HTTP
            await new Promise((resolve) => setTimeout(resolve, 1000));

            const searchedUser = users.find(
                (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
            );

            if (searchedUser) {
                const { password: _password, ...safeUser } = searchedUser;
                setUser(safeUser);
                setIsLoading(false);
                return { success: true };
            } else {
                setError("Credenciales incorrectas");
                setIsLoading(false);
                return { success: false };
            }
        } catch {
            setError("Error en el servidor. Inténtelo de nuevo.");
            setIsLoading(false);
            return { success: false };
        }
    };

    const logout = () => {
        if (logoutTimerRef.current) return;

        setError("");
        logoutTimerRef.current = setTimeout(() => {
            logoutTimerRef.current = null;
            // React Router aplica navigate() como transición. Si setUser(null) va por
            // separado, se pinta antes y ProtectedRoute manda al usuario a /login.
            // Dentro de la misma transición, ambos cambios se aplican a la vez.
            startTransition(() => {
                setUser(null);
                navigate("/", { replace: true });
            });
        }, 1000);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading, error, clearError }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
