import BookCard from "../BookCard/BookCard.jsx";
import styles from "./BookList.module.css";

export default function BookList({ books }) {
  return (
    <ul className={styles.grid}>
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  );
}
