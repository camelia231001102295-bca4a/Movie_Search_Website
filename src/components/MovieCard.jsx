import Poster from "./Poster";

export default function MovieCard({ movie, index, isFav, onToggleFav, onOpen }) {
  return (
    <article className="card" style={{ "--i": index }}>
      <button className="card-poster" onClick={() => onOpen(movie.imdbID)} aria-label={`Details for ${movie.Title}`}>
        <Poster src={movie.Poster} title={movie.Title} />
        <span className="card-overlay">View details</span>
      </button>
      <button
        className={isFav ? "heart on" : "heart"}
        onClick={() => onToggleFav(movie)}
        aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        aria-pressed={isFav}
      >
        {isFav ? "♥" : "♡"}
      </button>
      <div className="card-info">
        <h3 title={movie.Title}>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </article>
  );
}