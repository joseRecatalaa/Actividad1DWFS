import { useParams } from 'react-router-dom'

function BookDetail() {
  const { bookId } = useParams()
  // TODO: buscar el libro, mostrar detalles y botón "Añadir al carrito"
  return (
    <section>
      <h1>Libro {bookId}</h1>
    </section>
  )
}

export default BookDetail
