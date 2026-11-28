import { Routes, Route, Navigate } from 'react-router'
import { GENRES, MOVIES } from './data/movies'
// import MOVIES_JSON from './data/movies.json'
import About from './pages/about/about'
import Home from './pages/home/home'
import NotFound from './pages/not-found/notFound'
import Navbar from './components/navbar/navbar'
import './App.css'
import Movies from './pages/movies/movies'
import MovieDetail from './pages/movie-detail/movieDetail'

function App() {

  return (
    <>
      <Navbar />
      <main className="App page">
        <h1>CineClub</h1>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/peliculas" element={<Movies movies={MOVIES} />} />
          <Route path="/sobre-nosotros" element={<About />} />
          <Route path="/cartelera" element={<Navigate to="/peliculas" replace />} />
          <Route path="/peliculas/:movieId" element={<MovieDetail movies={MOVIES} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App
