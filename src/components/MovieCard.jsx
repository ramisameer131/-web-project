export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <div className="poster-wrap">
        <img
          className="movie-poster"
          src={movie.poster}
          alt={`${movie.title} poster`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = 'https://placehold.co/500x750/202638/ffffff?text=Movie+Poster'
          }}
        />
        <span className="rating">★ {movie.rating.toFixed(1)}</span>
      </div>
      <div className="movie-info">
        <div className="movie-title-row">
          <h2>{movie.title}</h2>
          <span className="year">{movie.year}</span>
        </div>
        <p className="genre">{movie.genre} · {movie.duration} min</p>
        <p className="description">{movie.description}</p>
      </div>
    </article>
  )
}