import { Link } from 'react-router-dom'

// Importante: desde aquí NO se puede añadir al carrito (solo desde BookDetail)
function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`}>
      <article>
        <h3>{book.title}</h3>
      </article>
    </Link>
  )
}

export default BookCard
