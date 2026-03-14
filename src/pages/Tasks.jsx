import React, { useEffect, useState } from "react";
import "../pages/Tasks.css";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    difficulty: "EASY",
    priority: "LOW",
    completed: false,
  });

  useEffect(() => {
    fetch("http://localhost:8080/tasks")
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error("Error fetching tasks:", error));
  }, []);

  // Add Task
  const addTask = (e) => {
    e.preventDefault();
    fetch("http://localhost:8080/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    })
      .then((response) => response.json())
      .then((data) => {
        setTasks([...tasks, data]);
        setNewTask({ title: "", description: "", difficulty: "EASY", priority: "LOW", completed: false });
      })
      .catch((error) => console.error("Error adding task:", error));
  };

  // Update Task
  const updateTask = (updatedTask) => {
    fetch(`http://localhost:8080/tasks/${updatedTask.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTask),
    })
      .then((response) => response.json())
      .then((data) => {
        setTasks(tasks.map((task) => (task.id === data.id ? data : task)));
      })
      .catch((error) => console.error("Error updating task:", error));
  };

  // Delete Task
  const deleteTask = (id) => {
    fetch(`http://localhost:8080/tasks/${id}`, { method: "DELETE" })
      .then(() => setTasks(tasks.filter((task) => task.id !== id)))
      .catch((error) => console.error("Error deleting task:", error));
  };

  return (
    <div className="tasks-container">
      <h2>Task Manager</h2>

      {/* Add Task Form */}
      <form className="add-task-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Title"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          required
        />
        <select value={newTask.difficulty} onChange={(e) => setNewTask({ ...newTask, difficulty: e.target.value })}>
        <option value="">--select difficulty--</option>
          <option value="EASY">EASY</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HARD">HARD</option>
        </select>
        <select value={newTask.priority} onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}>
        <option value="">--select priority--</option>
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      {/* Task Grid */}
      <div className="tasks-grid">
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <div key={task.id} className="task-box">
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p><strong>Difficulty:</strong> {task.difficulty}</p>
              <p><strong>Priority:</strong> {task.priority}</p>
              <p className={task.completed ? "completed" : "incomplete"}>
                {task.completed ? "Completed ✅" : "Incomplete ❌"}
              </p>
              <button className="edit-btn" onClick={() => updateTask({ ...task, completed: !task.completed })}>
                {task.completed ? "Mark Incomplete" : "Mark Complete"}
              </button>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          ))
        ) : (
          <p>No tasks found.</p>
        )}
      </div>
    </div>
  );
};

export default Tasks;
