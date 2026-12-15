import s from "./MovieGrid.module.css";
import type { Movie } from "../../types/movie";
interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}
export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={s.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <button onClick={() => onSelect(movie)}>
            {movie.poster_path ? (
              <img
                loading="lazy"
                src={"https://image.tmdb.org/t/p/w500" + movie.poster_path}
                alt=""
              />
            ) : (
              <span>No poster</span>
            )}
            {movie.title}
          </button>
        </li>
      ))}
    </ul>
  );
}
