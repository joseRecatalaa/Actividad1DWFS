import {Link} from 'react-router-dom'
import "./Landing.css"
import {books} from "../../data/books.js"

const novedades = [...books].sort((a,b) => b.anio - a.anio).at(1);

export default function Landing() {
    return (
        <main className="landing">
            <section>
                <h1>Relatos de Papel</h1>
                <h2>Ahora también con servicio Web</h2>
                <p>Descubre más de {books.length} libros en papel y en digital.</p>
                <p>TU ELIGES!!</p>
                <p>Busca, selecciona y compra desde cualquier dispositivo y lugar.</p>
                <div>
                    <Link to="/home">Ver catálogo</Link>
                    <Link to="/login">Iniciar Sesión</Link>
                </div>
            </section>
            <section>
                <h2>Novedades</h2>
                <div>
                    <article key={novedades.id}>
                        <h3>{novedades.titulo}</h3>
                        <p>{novedades.autor}</p>
                    </article>
                </div>
            </section>
            <section>
                <h2>Empieza a leer hoy</h2>
                <p>Inicia sesión para comprar o ver tus pedidos.</p>
                <Link to="/login">Iniciar Sesión</Link>
            </section>
        </main>
  )
}
