import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice.js";
import styles from "./BookCard.module.css";

// Importante: desde aquí NO se puede añadir al carrito (solo desde BookDetail)
export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className={styles.card}>
      <img
        className={styles.cover}
        src={book.portada}
        alt=""
        width="300"
        height="450"
        loading="lazy"
      />
      <div className={styles.info}>
        <h2 className={styles.title}>{book.titulo}</h2>
        <p className={styles.author}>{book.autor}</p>
        <p className={styles.price}>{formatPrice(book.precio)}</p>
        {book.stock === 0 && <p className={styles.soldOut}>Agotado</p>}
      </div>
    </Link>
  );
}
