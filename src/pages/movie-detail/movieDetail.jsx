import { Link, useParams } from "react-router";

function MovieDetail({ movies }) {
  const { movieId } = useParams()

  const movie = movies.find(movieObj => movieObj.id === Number(movieId))

  if (!movie) {
    return (
      <div>
        <h1>Película no encontrada</h1>
        <p>No hemos encontrado ninguna película con el id: {movieId}</p>
        <Link to="/peliculas">
          Vuelve a lista para buscar películas
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1>Película: {movie.title}</h1>

      <p>
        {movie.year} - {movie.director}
      </p>

      <p>{movie.synopsis}</p>


      <Link to={`/peliculas?genero=${movie.genre}`}>Ver más películas de este género</Link><br />
      <Link to="/peliculas">Volver a la lista</Link>
    </div>
  )
}

export default MovieDetail