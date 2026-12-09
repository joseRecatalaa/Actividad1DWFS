import { useEffect, useState } from 'react'
import { books as mockBooks } from '../data/books'

// Custom hook: carga los libros simulando una llamada al back-end
// y los filtra por título.
export function useBooks(searchTerm = '') {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      const term = searchTerm.trim().toLowerCase()
      setBooks(mockBooks.filter((b) => b.title.toLowerCase().includes(term)))
      setLoading(false)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchTerm])

  return { books, loading }
}
