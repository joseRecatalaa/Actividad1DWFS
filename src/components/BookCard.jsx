import { Link } from "react-router-dom";

// Importante: desde aquí NO se puede añadir al carrito (solo desde BookDetail)
export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`}>
      <article>
        <h3>{book.titulo}</h3>
      </article>
    </Link>
  );
}
