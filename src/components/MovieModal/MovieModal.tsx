import s from "./MovieModal.module.css";
import { useEffect, useRef, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import type { Movie } from "../../types/movie";
interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}
export default function MovieModal({ movie, onClose }: MovieModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, []);
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);
  return createPortal(
    <dialog
      className={s.modal}
      ref={ref}
      aria-labelledby="title"
      onCancel={onClose}
      onClick={(e: MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <article>
        <button onClick={onClose}>Close</button>
        <h2 id="title">{movie.title}</h2>
        {movie.backdrop_path && (
          <img
            src={"https://image.tmdb.org/t/p/w780" + movie.backdrop_path}
            alt=""
          />
        )}
        <p>{movie.overview || "No overview available."}</p>
        <small>
          Release: {movie.release_date || "Unknown"} · Rating:{" "}
          {movie.vote_average.toFixed(1)}/10
        </small>
      </article>
    </dialog>,
    document.body,
  );
}
