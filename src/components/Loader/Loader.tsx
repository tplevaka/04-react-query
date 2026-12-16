import styles from './Loader.module.css';
export default function Loader() {
  return <p className={styles.message} role="status">Loading movies, please wait...</p>;
}
