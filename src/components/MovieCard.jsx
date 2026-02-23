import './MovieCard.css'

const MovieCard = ({ movie, onDelete }) => {
  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={movie.posterURL} alt={movie.title} />
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p className="description">{movie.description}</p>
        <div className="rating">
          <span className="stars">★ {movie.rating}/10</span>
        </div>
        <button className="delete-btn" onClick={() => onDelete(movie.id)}>
          Remove
        </button>
      </div>
    </div>
  )
}

export default MovieCard
