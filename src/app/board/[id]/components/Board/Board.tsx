import React from 'react';
import Column from '../Column/Column';
import styles from './Board.module.css'


interface BoardProps {
  title: string;
  columns: { title: string; cards: string[] }[];  // Each column has a title and a list of cards
}

const Board = ({ title, columns }: BoardProps) => {
  return (
    <div>
      <h1>{title}</h1>
      <div className={styles.board}>
        {columns.map((column, index) => (
          <Column key={index} title={column.title} cards={column.cards} />
        ))}
      </div>
    </div>
  );
};

export default Board;