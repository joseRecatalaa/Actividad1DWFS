import styles from "./SearchBar.module.css";

export default function SearchBar({ value, onChange }) {
  return (
    <input
      className={styles.input}
      type="search"
      aria-label="Buscar libros por título"
      placeholder="Buscar por título..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
