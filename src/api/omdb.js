const BASE = "https://www.omdbapi.com/";
const KEY = import.meta.env.VITE_OMDB_API_KEY;

async function request(params, signal) {
  const qs = new URLSearchParams({ apikey: KEY, ...params });
  const res = await fetch(`${BASE}?${qs}`, { signal });
  if (!res.ok) throw new Error("Network problem. Check your connection and try again.");
  const data = await res.json();
  if (data.Response === "False") throw new Error(data.Error || "Something went wrong.");
  return data;
}

export async function searchMovies(query, page = 1, signal) {
  const data = await request({ s: query, page, type: "movie" }, signal);
  return { movies: data.Search, total: parseInt(data.totalResults, 10) };
}

export function getMovie(id, signal) {
  return request({ i: id, plot: "full" }, signal);
}