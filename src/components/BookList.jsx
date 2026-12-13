import BookCard from './BookCard'

export default function BookList({ books }) {
  return (
    <section>
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  )
}

