import s from "./App.module.css";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ReactPaginate from "react-paginate";
import { fetchMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import SearchBar from "../SearchBar/SearchBar";
import MovieGrid from "../MovieGrid/MovieGrid";
import MovieModal from "../MovieModal/MovieModal";
export default function App() {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [movie, setMovie] = useState<Movie | null>(null);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies({ page, query }),
    enabled: !!query,
    staleTime: 60000,
    retry: 1,
  });
  const count = Math.min(data?.total_pages ?? 0, 500);
  return (
    <main className={s.shell}>
      <SearchBar
        onSearch={(text: string) => {
          setQuery(text);
          setPage(1);
        }}
      />
      {!query && <h1>What are you watching tonight?</h1>}
      {isLoading && <p role="status">Loading movies…</p>}
      {isError && (
        <p role="alert">
          Unable to load movies.{" "}
          <button onClick={() => void refetch()}>Try again</button>
        </p>
      )}
      {data &&
        (data.results.length ? (
          <MovieGrid movies={data.results} onSelect={setMovie} />
        ) : (
          <p>No movies found. Try another title.</p>
        ))}
      {count > 1 && (
        <ReactPaginate
          pageCount={count}
          pageRangeDisplayed={3}
          marginPagesDisplayed={1}
          onPageChange={({ selected }: { selected: number }) => {
            setPage(selected + 1);
            window.scrollTo(0, 0);
          }}
          forcePage={page - 1}
          containerClassName={s.pagination}
          activeClassName={s.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}
      {movie && <MovieModal movie={movie} onClose={() => setMovie(null)} />}
    </main>
  );
}
