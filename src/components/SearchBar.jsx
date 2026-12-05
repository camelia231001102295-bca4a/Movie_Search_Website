export default function SearchBar({ value, onChange, recent, onPick }) {
  return (
    <div className="search-wrap">
      <div className="search">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search movies, e.g. Inception"
          aria-label="Search movies"
        />
        {value && (
          <button className="clear" onClick={() => onChange("")} aria-label="Clear search">
            ✕
          </button>
        )}
      </div>
      {recent.length > 0 && (
        <div className="chips">
          <span className="chips-label">Recent</span>
          {recent.map((r) => (
            <button key={r} className="chip" onClick={() => onPick(r)}>
              {r}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}