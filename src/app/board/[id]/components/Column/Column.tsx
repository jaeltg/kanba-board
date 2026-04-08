import React from 'react';
import Card from '../Card/Card';
import styles from './Column.module.css'


interface ColumnProps {
  title: string;
  cards: string[];
}

const Column = ({ title, cards }: ColumnProps) => {
  return (
    <div className={styles.column}>
      <h2>{title}</h2>
      <ul className={styles.cardList}>
        {cards.map((card, index) => (
          <Card key={index} title={card} />
        ))}
      </ul>
    </div>
  );
};

export default Column;