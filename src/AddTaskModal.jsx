import React, { useState } from 'react';

const AddTaskModal = ({ onAddTask, onClose }) => {
  const [title, setTitle] = useState('');
  const [subtaskInput, setSubtaskInput] = useState('');
  const [subtasks, setSubtasks] = useState([]);

  const handleAddSubtask = () => {
    if (subtaskInput.trim()) {
      setSubtasks([...subtasks, { text: subtaskInput, completed: false }]);
      setSubtaskInput('');
    }
  };

  const handleSubmitTask = () => {
    if (title.trim()) {
      onAddTask({ title, subtasks });
      setTitle('');
      setSubtasks([]);
      onClose();
    }
  };


  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add Task</h2>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter subtask"
          value={subtaskInput}
          onChange={(e) => setSubtaskInput(e.target.value)}
        />
        <button onClick={handleAddSubtask}>Add Subtask</button>
        <ul className="subtask-preview">
          {subtasks.map((subtask, index) => (
            <li key={index}>
              <span>{subtask.text}</span>
            </li>
          ))}
        </ul>
        <button onClick={handleSubmitTask} disabled={subtasks.length === 0} className='submit-button'>
          Submit Task
        </button>
        <button onClick={onClose} className="close-button">
          X
        </button>
      </div>
    </div>
  )
};

export default AddTaskModal;
