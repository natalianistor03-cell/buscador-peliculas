function MovieCard({ movie }) {
  const poster = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/300x444?text=Sin+imagen'

  return (
    <div className="card">
      <img src={poster} alt={movie.Title} />
      <div className="card-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </div>
  )
}

export default MovieCard