import axios from 'axios';
import type { Movie } from '../types/movie';
interface SearchParams { query: string; page: number; }
interface MovieResponse { results: Movie[]; total_pages: number; }
export async function fetchMovies(params: SearchParams): Promise<MovieResponse> {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  const { data } = token
    ? await axios.get<MovieResponse>('https://api.themoviedb.org/3/search/movie', { params, headers: { Authorization: 'Bearer ' + token } })
    : await axios.get<MovieResponse>('/api/movies', { params });
  return data;
}
