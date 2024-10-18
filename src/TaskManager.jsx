import React, { useState } from 'react';
import './App.css';

const TaskManager = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="task-manager">
      <h1>Task Manager</h1>
      <button onClick={() => setShowModal(true)}>Add Task</button>

    </div>
  );
};

export default TaskManager;
