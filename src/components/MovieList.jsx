import MovieCard from './MovieCard'
import './MovieList.css'

const MovieList = ({ movies, onDelete }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <p>No movies found. Add a movie to get started!</p>
      </div>
    )
  }

  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default MovieList
