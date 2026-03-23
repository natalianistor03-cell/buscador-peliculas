function SearchBar({ query, onSearch }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Busca una película..."
        value={query}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  )
}

export default SearchBar