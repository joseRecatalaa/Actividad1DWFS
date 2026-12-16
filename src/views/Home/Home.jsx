import { useState } from "react";
import SearchBar from "../../components/SearchBar/SearchBar.jsx";
import BookList from "../../components/BookList/BookList.jsx";
import { useBooks } from "../../hooks/useBooks.js";
import styles from "./Home.module.css";

const PAGE_SIZE = 18;

export default function Home() {
    const [search, setSearch] = useState("");
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const { books, loading } = useBooks(search);

    // Al cambiar la búsqueda enseñamos otra vez solo los 20 primeros
    const handleSearch = (value) => {
        setSearch(value);
        setVisibleCount(PAGE_SIZE);
    };

    return (
        <section className={styles.home}>
            <h1 className={styles.heading}>Nuestro catálogo</h1>
            <SearchBar value={search} onChange={handleSearch} />

            <p className={styles.status} role="status">
                {loading ? "Cargando..." : `Libros encontrados: ${books.length} (${visibleCount} visibles)`}
            </p>

            {!loading && books.length === 0 ? (
                <p className={styles.empty}>
                    No hay libros cuyo título contenga «{search.trim()}».
                </p>
            ) : (
                <BookList books={books.slice(0, visibleCount)} />
            )}

            {visibleCount < books.length && (
                <button
                    type="button"
                    className={styles.more}
                    onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}
                >
                    Ver más
                </button>
            )}
        </section>
    );
}
