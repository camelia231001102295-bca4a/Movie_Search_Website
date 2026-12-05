import MovieCard from "./MovieCard";

export default function MovieGrid({ movies, loading, error, emptyText, favorites, onToggleFav, onOpen }) {
  if (loading) {
    return (
      <div className="grid">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="card skeleton" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="message">
        <div className="message-icon">🎬</div>
        <h2>{error}</h2>
        <p>Try a different title, or check the spelling.</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="message">
        <div className="message-icon">🍿</div>
        <h2>{emptyText || "Nothing to show yet."}</h2>
      </div>
    );
  }

  return (
    <div className="grid">
      {movies.map((m, i) => (
        <MovieCard
          key={m.imdbID}
          movie={m}
          index={i}
          isFav={favorites.some((f) => f.imdbID === m.imdbID)}
          onToggleFav={onToggleFav}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}