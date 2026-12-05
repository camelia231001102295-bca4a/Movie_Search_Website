export default function Header({ view, onView, favCount, theme, onTheme }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <button className="logo" onClick={() => onView("search")} aria-label="CineSearch home">
          <span className="logo-mark">▶</span> CineSearch
        </button>
        <nav className="nav">
          <button className={view === "search" ? "tab active" : "tab"} onClick={() => onView("search")}>
            Search
          </button>
          <button className={view === "favorites" ? "tab active" : "tab"} onClick={() => onView("favorites")}>
            Favorites
            {favCount > 0 && <span className="badge">{favCount}</span>}
          </button>
          <button className="icon-btn" onClick={onTheme} aria-label="Toggle theme">
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </nav>
      </div>
    </header>
  );
}