import { useEffect, useState } from "react";
import { books as mockBooks } from "../data/books";

const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
// Custom hook: carga los libros simulando una llamada al back-end
// y los filtra por título.
export function useBooks(searchTerm = "") {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setBooks(mockBooks);
      setLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const term = normalizar(searchTerm.trim());
  const filteredBooks = books.filter((book) =>
    normalizar(book.titulo).includes(term),
  );

  return { books: filteredBooks, loading };
}
