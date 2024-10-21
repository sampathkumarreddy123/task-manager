import React from "react";

const TaskCard = ({ task, onToggleSubtask }) => {
  const allSubtasksCompleted = task.subtasks.every(subtask => subtask.completed);

return(
  <div className="task-card">
  <h3 className={allSubtasksCompleted ? 'completed' : ''}>{task.title}</h3>
</div>
)
};
export default TaskCard;