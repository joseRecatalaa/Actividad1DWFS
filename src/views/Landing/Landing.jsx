import {Link} from 'react-router-dom'
import "./Landing.css"
import BookList from "../../components/BookList/BookList.jsx";
import {useBooks} from "../../hooks/useBooks.js";
import {useState} from "react";

const PAGE_SIZE = 8;

export default function Landing() {
    const [search, setSearch] = useState("");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const { books, loading } = useBooks(search);

    const handleSearch = (value) => {
        setSearch(value);
        setVisibleCount(PAGE_SIZE);
    };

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
                <BookList books={books.slice(0, visibleCount)} />
            </section>
            <section>
                <h2>Empieza a leer hoy</h2>
                <p>Inicia sesión para comprar o ver tus pedidos.</p>
                <Link to="/login">Iniciar Sesión</Link>
            </section>
        </main>
  )
}
