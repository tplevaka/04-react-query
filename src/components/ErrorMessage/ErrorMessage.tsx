import styles from './ErrorMessage.module.css';
interface ErrorMessageProps { onRetry: () => void; }
export default function ErrorMessage({ onRetry }: ErrorMessageProps) {
  return <div className={styles.message} role="alert"><p>Unable to load movies.</p><button type="button" onClick={onRetry}>Try again</button></div>;
}
