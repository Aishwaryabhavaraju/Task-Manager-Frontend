import React, { useState } from "react";

const TaskForm = ({ onAddTask }) => {
  const [task, setTask] = useState({
    title: "",
    description: "",
    difficulty: "MEDIUM",
    priority: "NORMAL",
    completed: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.title.trim() === "") return;
    onAddTask(task);
    setTask({ title: "", description: "", difficulty: "MEDIUM", priority: "NORMAL", completed: false });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="title" value={task.title} onChange={handleChange} placeholder="Title" required />
      <input type="text" name="description" value={task.description} onChange={handleChange} placeholder="Description" />
      <select name="difficulty" value={task.difficulty} onChange={handleChange}>
        <option value="EASY">Easy</option>
        <option value="MEDIUM">Medium</option>
        <option value="HARD">Hard</option>
      </select>
      <select name="priority" value={task.priority} onChange={handleChange}>
        <option value="LOW">Low</option>
        <option value="NORMAL">Normal</option>
        <option value="HIGH">High</option>
      </select>
      <button type="submit">Add Task</button>
    </form>
  );
};

export default TaskForm;
