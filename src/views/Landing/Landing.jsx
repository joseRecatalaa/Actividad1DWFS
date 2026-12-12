import { Link } from 'react-router-dom'
import "./Landing.css"

export default function Landing() {
  return (
      <>
      <section className="landing">
        <h1>Relatos de Papel</h1>
        <h2>Ahora tambien con servicio Web</h2>
          {/* TODO: landing */}
          <Link to="/home">Entrar</Link>
      </section>
      <section>
          <Link to="/login">Iniciar Sesión</Link>
      </section>
      </>
  )
}
