import axios from 'axios';
import type { MovieResponse } from '../types/movie';
interface SearchParams { query: string; page: number; }
export async function fetchMovies(params: SearchParams): Promise<MovieResponse> {
  const { data } = await axios.get<MovieResponse>('/api/movies', { params });
  return data;
}
