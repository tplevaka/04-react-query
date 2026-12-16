import toast from 'react-hot-toast';
import s from './SearchBar.module.css';
interface SearchBarProps { onSubmit: (text: string) => void; }
export default function SearchBar({ onSubmit }: SearchBarProps) {
  function submit(formData: FormData) {
    const text = String(formData.get('query') ?? '').trim();
    if (!text) { toast.error('Please enter your search query.'); return; }
    onSubmit(text);
  }
  return <header className={s.bar}><strong>FRAME /</strong><form action={submit}><input type="search" name="query" placeholder="Search movies…" aria-label="Movie title" /><button>Search</button></form></header>;
}
