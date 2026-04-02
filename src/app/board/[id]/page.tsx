import styles from "../../page.module.css";
import Board from "./components/Board/Board";

export default function BoardPage() {
  return (
    <div className={styles.page}>
        <Board/>
    </div>
  );
}