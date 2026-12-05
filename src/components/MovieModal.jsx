import { useEffect, useState } from "react";
import { getMovie } from "../api/omdb";
import Poster from "./Poster";

const RATING_LABELS = {
  "Internet Movie Database": "IMDb",
  "Rotten Tomatoes": "Rotten Tomatoes",
  Metacritic: "Metacritic",
};

export default function MovieModal({ id, isFav, onToggleFav, onClose }) {
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const ctrl = new AbortController();
    getMovie(id, ctrl.signal)
      .then(setMovie)
      .catch((e) => e.name !== "AbortError" && setError(e.message));
    return () => ctrl.abort();
  }, [id]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        {!movie && !error && <div className="spinner" aria-label="Loading" />}
        {error && <div className="message"><h2>{error}</h2></div>}

        {movie && (
          <div className="modal-body">
            <div className="modal-poster">
              <Poster src={movie.Poster} title={movie.Title} />
            </div>
            <div className="modal-info">
              <h2>{movie.Title}</h2>
              <p className="meta">
                {[movie.Year, movie.Rated, movie.Runtime].filter((x) => x && x !== "N/A").join("  •  ")}
              </p>
              <div className="genres">
                {movie.Genre?.split(",").map((g) => <span key={g} className="genre">{g.trim()}</span>)}
              </div>

              <div className="ratings">
                {movie.Ratings?.map((r) => (
                  <div key={r.Source} className="rating">
                    <strong>{r.Value}</strong>
                    <span>{RATING_LABELS[r.Source] || r.Source}</span>
                  </div>
                ))}
              </div>

              <p className="plot">{movie.Plot}</p>
              <p className="credit"><b>Director:</b> {movie.Director}</p>
              <p className="credit"><b>Cast:</b> {movie.Actors}</p>

              <button className={isFav ? "fav-btn on" : "fav-btn"} onClick={() => onToggleFav(movie)}>
                {isFav ? "♥ Saved to favorites" : "♡ Add to favorites"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}