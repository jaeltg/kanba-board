import React from 'react';
import styles from'./Card.module.css'

interface CardProps {
  title: string;
}

const Card = ({ title }: CardProps) => {
  return (
    <li
      className={styles.card}
    >
      {title}
    </li>
  );
};

export default Card;