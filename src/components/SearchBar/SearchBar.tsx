import s from "./SearchBar.module.css";
import { useState, type FormEvent } from "react";
interface SearchBarProps {
  onSearch: (text: string) => void;
}
export default function SearchBar({ onSearch }: SearchBarProps) {
  const [error, setError] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = String(
      new FormData(e.currentTarget).get("query") ?? "",
    ).trim();
    setError(!text);
    if (text) onSearch(text);
  }
  return (
    <header className={s.bar}>
      <strong>FRAME /</strong>
      <form onSubmit={submit}>
        <input
          type="search"
          name="query"
          placeholder="Search movies…"
          aria-label="Movie title"
        />
        <button>Search</button>
      </form>
      {error && <span role="alert">Enter a movie title.</span>}
    </header>
  );
}
