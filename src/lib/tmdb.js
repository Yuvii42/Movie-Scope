const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p";

export const posterUrl = (path, size = "w342") => (path ? `${IMG_BASE}/${size}${path}` : null);

function getApiKey() {
  const key = import.meta.env.VITE_TMDB_API_KEY;
  if (!key) {
    console.warn("[TMDB] Missing VITE_TMDB_API_KEY");
    return "";
  }
  return key;
}

async function request(url, signal) {
  const apiKey = getApiKey();
  const u = new URL(url);
  u.searchParams.set("api_key", apiKey);

  const res = await fetch(u, { signal });
  if (!res.ok) throw new Error(`TMDB error: ${res.status} ${res.statusText}`);
  return res.json();
}

export async function fetchPopular(signal) {
  const url = `${API_BASE}/movie/popular?language=en-US&page=1`;
  const data = await request(url, signal);
  return data.results;
}

export async function searchMovies(query, signal) {
  const url = `${API_BASE}/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`;
  const data = await request(url, signal);
  return data.results;
}
