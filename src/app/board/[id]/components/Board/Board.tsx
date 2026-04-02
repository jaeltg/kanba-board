import Column from '../Column/Column';
import styles from './Board.module.css';

export default function Board() {
  return (
    <div className={styles.board}>
        <Column />
        <Column />
        <Column />
    </div>
  );
}