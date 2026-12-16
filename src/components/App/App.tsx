import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import s from "./App.module.css";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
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
  const { data, isFetching, isSuccess, isPlaceholderData, isError, refetch } = useQuery({
    queryKey: ["movies", query, page],
    queryFn: () => fetchMovies({ page, query }),
    enabled: !!query,
    placeholderData: (previous, previousQuery) => previousQuery?.queryKey[1] === query ? keepPreviousData(previous) : undefined,
    staleTime: 60000,
    retry: 1,
  });
  useEffect(() => {
    if (isSuccess && !isPlaceholderData && !isFetching && data.results.length === 0) toast("No movies found for your request.", { id: "empty-movie-search" });
  }, [data, isFetching, isPlaceholderData, isSuccess]);
  const count = Math.min(data?.total_pages ?? 0, 500);
  return (
    <main className={s.shell} aria-busy={isFetching}>
      <Toaster />
      <SearchBar
        onSubmit={(text: string) => {
          setQuery(text);
          setPage(1);
        }}
      />
      {!query && <h1>What are you watching tonight?</h1>}
      {isFetching && !data && <Loader />}
      {isError && <ErrorMessage onRetry={() => void refetch()} />}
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
