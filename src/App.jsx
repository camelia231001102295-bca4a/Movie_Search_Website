import { useEffect, useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import MovieGrid from "./components/MovieGrid";
import Pagination from "./components/Pagination";
import MovieModal from "./components/MovieModal";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import useDebounce from "./hooks/useDebounce";
import useLocalStorage from "./hooks/useLocalStorage";
import { searchMovies } from "./api/omdb";

export default function App() {
  const [query, setQuery] = useLocalStorage("cs_query", "Batman");
  const [recent, setRecent] = useLocalStorage("cs_recent", []);
  const [favorites, setFavorites] = useLocalStorage("cs_favorites", []);
  const [theme, setTheme] = useLocalStorage("cs_theme", "dark");
  const [view, setView] = useLocalStorage("cs_view", "search"); // "search" | "favorites"

  const [page, setPage] = useState(1);
  const [movies, setMovies] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const debounced = useDebounce(query, 500);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  // Fetch whenever the debounced query or page changes
  useEffect(() => {
    const q = debounced.trim();
    if (q.length < 2) {
      setMovies([]);
      setTotal(0);
      setError("");
      return;
    }
    const ctrl = new AbortController();
    setLoading(true);
    setError("");
    searchMovies(q, page, ctrl.signal)
      .then(({ movies, total }) => {
        setMovies(movies);
        setTotal(total);
        setRecent((r) => [q, ...r.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 5));
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setMovies([]);
        setTotal(0);
        setError(e.message);
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      });
    return () => ctrl.abort();
  }, [debounced, page]);

  const handleQuery = (value) => {
    setQuery(value);
    setPage(1);
    setView("search");
  };

  const goHome = () => {
    setView("search");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleFavorite = (m) => {
    setFavorites((favs) =>
      favs.some((f) => f.imdbID === m.imdbID)
        ? favs.filter((f) => f.imdbID !== m.imdbID)
        : [...favs, { imdbID: m.imdbID, Title: m.Title, Year: m.Year, Poster: m.Poster }]
    );
  };

  const changePage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showingFavs = view === "favorites";
  const emptyText = showingFavs
    ? "No favorites yet. Tap the heart on any movie to save it here."
    : query.trim().length < 2
    ? "Type at least 2 letters to search for a movie."
    : "";

  return (
    <div className="app">
      <div className="orbs" aria-hidden="true"><span /><span /><span /></div>

      <Header
        view={view}
        onView={setView}
        favCount={favorites.length}
        theme={theme}
        onTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
      />

      <main className="container">
        {!showingFavs && (
          <section className="hero">
            <h1>What are we watching tonight?</h1>
            <p className="tagline">Search thousands of titles, check ratings, and save your favorites.</p>
            <SearchBar value={query} onChange={handleQuery} recent={recent} onPick={handleQuery} />
          </section>
        )}

        {showingFavs && (
          <section className="hero compact">
            <button className="back-btn" onClick={goHome}>← Back to home</button>
            <h1>Your favorites</h1>
            <p className="sub">{favorites.length} saved on this device</p>
          </section>
        )}

        {!showingFavs && !loading && total > 0 && (
          <p className="sub results-info">
            {total.toLocaleString()} results for “{debounced.trim()}”
          </p>
        )}

        <MovieGrid
          movies={showingFavs ? favorites : movies}
          loading={!showingFavs && loading}
          error={showingFavs ? "" : error}
          emptyText={emptyText}
          favorites={favorites}
          onToggleFav={toggleFavorite}
          onOpen={setSelectedId}
        />

        {!showingFavs && !loading && total > 10 && (
          <Pagination page={page} total={total} onChange={changePage} />
        )}
      </main>

      <Footer />

      {selectedId && (
        <MovieModal
          id={selectedId}
          isFav={favorites.some((f) => f.imdbID === selectedId)}
          onToggleFav={toggleFavorite}
          onClose={() => setSelectedId(null)}
        />
      )}

      <BackToTop />
    </div>
  );
}