import React from "react";
import "../components/TaskItem.css";

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const toggleComplete = () => {
    onUpdate({ ...task, completed: !task.completed });
  };

  return (
    <div className="task-box">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p><strong>Difficulty:</strong> {task.difficulty}</p>
      <p><strong>Priority:</strong> {task.priority}</p>
      <p className={task.completed ? "completed" : "incomplete"}>
        {task.completed ? "Completed" : "Incomplete"}
      </p>
      <button onClick={toggleComplete} className="complete-btn">
        {task.completed ? "Mark Incomplete" : "Mark Complete"}
      </button>
      <button onClick={() => onDelete(task.id)} className="delete-btn">Delete</button>
    </div>
  );
};

export default TaskItem;
