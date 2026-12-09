import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import BookList from '../components/BookList'
import { useBooks } from '../hooks/useBooks'

function Home() {
  const [search, setSearch] = useState('')
  const { books, loading } = useBooks(search)

  return (
    <section>
      <SearchBar value={search} onChange={setSearch} />
      {loading ? <p>Cargando...</p> : <BookList books={books} />}
    </section>
  )
}

export default Home
