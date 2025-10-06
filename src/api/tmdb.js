import axios from 'axios'


const API_KEY = import.meta.env.VITE_TMDB_API_KEY
const BASE = 'https://api.themoviedb.org/3'
const IMG_BASE = 'https://image.tmdb.org/t/p/w500'


if (!API_KEY) {
console.warn('VITE_TMDB_API_KEY is not set. Add it to your .env file.');
}


const client = axios.create({
baseURL: BASE,
params: {
api_key: API_KEY,
language: 'en-US',
},
})


export async function fetchPopular(page = 1) {
const res = await client.get('/movie/popular', { params: { page } })
return res.data
}


export async function searchMovies(query, page = 1) {
if (!query) return { results: [] }
const res = await client.get('/search/movie', { params: { query, page, include_adult: false } })
return res.data
}


export function posterUrl(path) {
return path ? `${IMG_BASE}${path}` : null
}


export default { fetchPopular, searchMovies, posterUrl }