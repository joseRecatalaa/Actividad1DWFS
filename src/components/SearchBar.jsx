function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      placeholder="Buscar por título..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

export default SearchBar
