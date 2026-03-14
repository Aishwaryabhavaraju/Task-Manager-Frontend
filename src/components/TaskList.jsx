import React from "react";
import TaskItem from "./TaskItem";
import "../components/TaskList.css";

const TaskList = ({ tasks, onUpdate, onDelete }) => {
  return (
    <div className="tasks-grid">
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((task) => (
          <TaskItem key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default TaskList;
