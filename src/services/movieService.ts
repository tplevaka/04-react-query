import axios from "axios";
import type { MovieResponse } from "../types/movie";
interface SearchParams {
  query: string;
  page: number;
}
export async function fetchMovies(params: SearchParams) {
  const token = import.meta.env.VITE_TMDB_TOKEN;
  if (!token) throw new Error("TMDB token missing");
  const { data } = await axios.get<MovieResponse>(
    "https://api.themoviedb.org/3/search/movie",
    { params, headers: { Authorization: "Bearer " + token } },
  );
  return data;
}
