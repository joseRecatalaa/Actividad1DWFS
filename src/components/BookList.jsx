import BookCard from './BookCard'

function BookList({ books }) {
  return (
    <section>
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  )
}

export default BookList
