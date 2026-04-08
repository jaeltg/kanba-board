import React from 'react';
import Board from './components/Board/Board';


const BoardPage = () => {
  const columns = [
    { title: 'To Do', cards: ['Task 1', 'Task 2', 'Task 3'] },
    { title: 'In Progress', cards: ['Task 4', 'Task 5'] },
    { title: 'Done', cards: ['Task 6'] },
  ];

  return (
    <div>
      <Board title="Project Board" columns={columns} />
    </div>
  );
};

export default BoardPage;
