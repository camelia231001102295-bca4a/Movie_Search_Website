import { useState } from "react";

export default function Poster({ src, title }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || src === "N/A" || failed) {
    return (
      <div className="no-poster">
        <span className="no-emoji">🎞️</span>
        <span className="no-title">{title}</span>
      </div>
    );
  }

  return (
    <img
      className={loaded ? "poster-img loaded" : "poster-img"}
      src={src}
      alt={`${title} poster`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
    />
  );
}