import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useBooks } from "../../hooks/useBooks.js";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { formatPrice } from "../../utils/formatPrice.js";
import Stars from "../../components/Stars/Stars.jsx";
import styles from "./BookDetail.module.css";

function BookDetail() {
  const { bookId } = useParams();
  const { books, loading } = useBooks();
  const { addToCarrito } = useCarrito();

  // Cuando abrimos un libro se hace scroll hacia arriba
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [bookId]);

  if (loading) {
    return <p className={styles.message}>Cargando...</p>;
  }

  const book = books.find((b) => b.id === Number(bookId));

  if (!book) {
    return (
      <section className={styles.message}>
        <h1>Libro no encontrado</h1>
        <Link to="/home">Volver al catálogo</Link>
      </section>
    );
  }

  const isSoldOut = book.stock === 0;

  return (
    <section className={styles.detail}>
      <Link to="/home" className={styles.back}>
        ← Volver al catálogo
      </Link>

      <div className={styles.layout}>
        <img
          className={styles.cover}
          src={book.portada}
          alt={`Portada de ${book.titulo}`}
          width="300"
          height="450"
        />

        <div>
          <h1 className={styles.title}>{book.titulo}</h1>
          <p className={styles.author}>{book.autor}</p>
          <p className={styles.valoracion}>
            <Stars value={book.valoracion} />
            <span aria-hidden="true">{book.valoracion.toFixed(1)} </span>
            ({book.resenas} reseñas)
          </p>
          <p>
            ⭐Valoración: {book.valoracion} de 5 ({book.resenas} reseñas)
          </p>
          <p className={styles.synopsis}>{book.sinopsis}</p>

          <dl className={styles.data}>
            <dt>Género</dt>
            <dd>{book.genero}</dd>
            <dt>Formato</dt>
            <dd>{book.formato}</dd>
            <dt>Páginas</dt>
            <dd>{book.paginas}</dd>
            <dt>Año</dt>
            <dd>{book.anio}</dd>
            <dt>Idioma</dt>
            <dd>{book.idioma}</dd>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </dl>

          <p className={styles.price}>{formatPrice(book.precio)}</p>
          <button
            type="button"
            className={styles.add}
            disabled={isSoldOut}
            onClick={() => addToCarrito(book)}
          >
            {isSoldOut ? "Agotado" : "Añadir al carrito"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default BookDetail;
