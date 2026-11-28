import { Link } from "react-router"

function Home() {
  return (
    <div>
      <h1>Bienvenidos a CineClub</h1>
      <p>Las mejores películas</p>

      <Link to="/peliculas">Ver las películas</Link>
    </div>
  )
}

export default Home