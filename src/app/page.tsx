import Link from 'next/link';
import styles from './page.module.css';

const Home = () => {
  const boards = [
    { id: 1, title: 'Board 1' },
    { id: 2, title: 'Board 2' },
    { id: 3, title: 'Board 3' },
  ];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to the Kanban Board App</h1>
      <button>Create New Board</button>
      <ul className={styles.boardList}>
        {boards.map((board) => (
          <li key={board.id} className={styles.boardItem}>
            <Link href={`/board/${board.id}`} className={styles.link}>
              {board.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
