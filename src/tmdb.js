// TMDB free public API — rate limit is 40 req/10s which is very generous.
// This uses a read-only API key (safe to embed in frontend).
// You can replace with your own from https://www.themoviedb.org/settings/api
const API_KEY = "3fd2be6f0c70a2a598f084ddfb75487c"; // public TMDB read-only key
const BASE = "https://api.themoviedb.org/3";
export const IMG_BASE = "https://image.tmdb.org/t/p";

async function get(path, params = {}) {
  const url = new URL(`${BASE}${path}`);
  url.searchParams.set("api_key", API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`TMDB error ${res.status}`);
  return res.json();
}

export const tmdb = {
  trending: (time = "week") => get(`/trending/movie/${time}`),
  popular: (page = 1) => get("/movie/popular", { page }),
  topRated: (page = 1) => get("/movie/top_rated", { page }),
  nowPlaying: (page = 1) => get("/movie/now_playing", { page }),
  upcoming: (page = 1) => get("/movie/upcoming", { page }),
  details: (id) => get(`/movie/${id}`, { append_to_response: "credits,videos,similar,reviews" }),
  search: (query, page = 1) => get("/search/movie", { query, page }),
  genres: () => get("/genre/movie/list"),
  byGenre: (genreId, page = 1) => get("/discover/movie", { with_genres: genreId, sort_by: "popularity.desc", page }),
};

export function poster(path, size = "w342") {
  if (!path) return null;
  return `${IMG_BASE}/${size}${path}`;
}

export function backdrop(path, size = "w1280") {
  if (!path) return null;
  return `${IMG_BASE}/${size}${path}`;
}

export function year(dateStr) {
  return dateStr ? dateStr.slice(0, 4) : "—";
}

export function runtime(mins) {
  if (!mins) return "";
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}
