import { Link, useSearchParams } from "react-router"
import { GENRES } from '../../data/movies'

function Movies({ movies }) {
  const [searchParams, setSearchParams] = useSearchParams() // obj

  const genre = searchParams.get('genero') // genero || null

  const visibleMovies = genre
    ? movies.filter(movie => movie.genre === genre)
    : movies

  return (
    <div>
      <h1>Películas</h1>

      <div className="filters">
        <button onClick={() => setSearchParams({})}>
          Todos los géneros
        </button>
        {GENRES.map(genreObj => (
          <button
            key={genreObj.id}
            className={genre === genreObj.id ? 'selected' : ''}
            onClick={() => setSearchParams({ genero: genreObj.id })}
          >
            {genreObj.label}
          </button>
        ))}
      </div>

      {visibleMovies.length > 0
        ? (
        <div className="movie-list">
          {visibleMovies.map(movie => (
            <div key={movie.id} className="movie-card">
              <div className="poster">{movie.poster}</div>
              <h3>{movie.title}</h3>
              <p>{movie.year}</p>
              <Link to={`/peliculas/${movie.id}`}>Ver más detalles</Link>
            </div>
          ))}
        </div>
        ) : (
          <p>No hay películas de ese género</p>
        )
      }

    </div>
  )
}

export default Movies