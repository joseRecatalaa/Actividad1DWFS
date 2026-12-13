import { createContext, useContext, useState } from 'react'
import {users} from "../data/users.js";
import {useNavigate} from "react-router-dom";

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();


  const login = async (email, password) => {
    setIsLoading(true);
    setError("");

    if (!email.trim() || !password.trim()){
      setIsLoading(false);
      setError("Email y contraseña son obligatorios");
      return {success: false};
    }

    try {
      // Simular petición HTTP
      await new Promise(resolve => setTimeout(resolve, 1000));

      const user = users.find(
          u => u.email === email && u.password === password
      );

      if (user) {
        setUser(user);
        console.log("Login exitoso para:", user.user.displayName);
        setIsLoading(false);
        return { success: true };
      } else {
        setError("Credenciales incorrectos");
        setIsLoading(false);
        return { success: false };
      }

    } catch (err){
      setError("Error en el servidor. Inténtelo de nuevo.")
      setIsLoading(false);
      return {success: false};
    }
  }

  const logout = () => {
    setTimeout(() => {
      setUser(null);
      navigate("/");
    }, 1000)
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
