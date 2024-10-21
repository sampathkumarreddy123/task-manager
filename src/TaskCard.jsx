import React from "react";

const TaskCard = ({ task, onToggleSubtask }) => {
  const allSubtasksCompleted = task.subtasks.every(subtask => subtask.completed);

return(
  <div className="task-card">
  <h3 className={allSubtasksCompleted ? 'completed' : ''}>{task.title}</h3>
  <ul className="subtask-list">
        {task.subtasks.map((subtask, index) => (
          <li key={index}>
            <input
              type="checkbox"
              checked={subtask.completed}
              onChange={() => onToggleSubtask(index)} 
            />
            <span className={subtask.completed ? 'completed' : ''}>
              {subtask.text}
            </span>
          </li>
        ))}
      </ul>

</div>
)
};
export default TaskCard;