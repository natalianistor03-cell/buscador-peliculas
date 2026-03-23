import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import MovieList from './components/MovieList'

const API_KEY = 'API_KEY'

function App() {
  const [query, setQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

useEffect(() => {
  if (query.length < 3) {
    setMovies([])
    setError('')
    return
  }

  setLoading(true)

  const timeout = setTimeout(async () => {
    setError('')

    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`)
      const data = await res.json()

      if (data.Search) {
        setMovies(data.Search)
      } else {
        setMovies([])
        setError('No se encontraron películas 😕')
      }
    } catch (err) {
      setError('Algo salió mal, intenta de nuevo.')
      setMovies([])
    } finally {
      setLoading(false)
    }
  }, 500) // espera 500ms antes de buscar

  return () => clearTimeout(timeout) // cancela si el usuario sigue escribiendo
}, [query])

  return (
    <div className="app">
      <h1>🎬 Buscador de Películas</h1>
      <SearchBar query={query} onSearch={setQuery} />

      {loading && <p>Buscando...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && movies.length > 0 && (
        <p>{movies.length} resultados para "{query}"</p>
      )}

      <MovieList movies={movies} />
    </div>
  )
}

export default App