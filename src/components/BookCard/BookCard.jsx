import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/formatPrice.js";
import Stars from "../Stars/Stars.jsx";
import styles from "./BookCard.module.css";

// Importante: desde aquí NO se puede añadir al carrito (solo desde BookDetail)
export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className={styles.card}>
        <div className={styles.imagen}>
            <img
                className={styles.cover}
                src={book.portada}
                alt=""
                width="300"
                height="450"
                loading="lazy"
            />
            <p className={styles.valoracion}>
                <Stars value={book.valoracion} />
                <span aria-hidden="true">{book.valoracion.toFixed(1)}</span>
            </p>
        </div>
      <div className={styles.info}>
        <h2 className={styles.title}>{book.titulo}</h2>
        <p className={styles.author}>{book.autor}</p>
        <p className={styles.price}>{formatPrice(book.precio)}</p>
        {book.stock === 0 && <p className={styles.soldOut}>Agotado</p>}
      </div>
    </Link>
  );
}
