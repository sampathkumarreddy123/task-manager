import React, { useState } from 'react';
import AddTaskModal from './AddTaskModal';
import TaskCard from './TaskCard';
import './App.css';

const TaskManager = () => {
  const [showModal, setShowModal] = useState(false);
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
  };

  const handleToggleSubtask = (taskIndex, subtaskIndex) => {
    const updatedTasks = [...tasks];
    updatedTasks[taskIndex].subtasks[subtaskIndex].completed = !updatedTasks[taskIndex].subtasks[subtaskIndex].completed;
    setTasks(updatedTasks); 
  };

  return (
    <div className="task-manager">
      <h1>Task Manager</h1>
      <button onClick={() => setShowModal(true)}>Add Task</button>
      {showModal && (
        <AddTaskModal onAddTask={handleAddTask} onClose={() => setShowModal(false)} />
      )}
      <div className="task-list">
        {tasks.map((task, taskIndex) => (
          <TaskCard
            key={taskIndex}
            task={task}
            onToggleSubtask={(subtaskIndex) => handleToggleSubtask(taskIndex, subtaskIndex)} 
          />
        ))}
      </div>

    </div>
  );
};

export default TaskManager;
