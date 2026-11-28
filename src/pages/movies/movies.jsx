function Movies({ movies }) {
  return (
    <div>
      <h1>Películas</h1>

      <div className="movie-list">
        {movies.map(movie => (
          <div key={movie.id} className="movie-card">
            <div className="poster">{movie.poster}</div>
            <h3>{movie.title}</h3>
            <p>{movie.year}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Movies