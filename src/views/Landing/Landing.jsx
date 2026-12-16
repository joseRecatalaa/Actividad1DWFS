import {Link} from 'react-router-dom'
import styles from "./Landing.module.css"
import BookList from "../../components/BookList/BookList.jsx";
import {useBooks} from "../../hooks/useBooks.js";

// Número de libros que se muestran en "Novedades"
const NOVEDADES = 8;

export default function Landing() {
    const { books, loading } = useBooks();

    return (
        <main className={styles.landing}>
            <section>
                <h1>Relatos de Papel</h1>
                <h2>Ahora también con servicio Web</h2>
                <p>
                    {loading
                        ? "Descubre nuestro catálogo de libros en papel y en digital."
                        : `Descubre ${books.length} libros en papel y en digital.`}
                </p>
                <p>¡TÚ ELIGES!</p>
                <p>Busca, selecciona y compra desde cualquier dispositivo y lugar.</p>
                <div>
                    <Link to="/home">Ver catálogo</Link>
                    <Link to="/login">Iniciar Sesión</Link>
                </div>
            </section>
            <section>
                <h2>Novedades</h2>
                <BookList books={books.slice(0, NOVEDADES)} />
            </section>
            <section>
                <h2>Empieza a leer hoy</h2>
                <p>Inicia sesión para comprar o ver tus pedidos.</p>
                <Link to="/login">Iniciar Sesión</Link>
            </section>
        </main>
  )
}
