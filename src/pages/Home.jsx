import React, { useEffect, useState } from "react";

const Home = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/tasks")
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((error) => console.error("Error fetching tasks:", error));
  }, []);

  // Toggle task completion
  const toggleCompletion = (task) => {
    const updatedTask = { ...task, completed: !task.completed };

    fetch(`http://localhost:8080/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedTask),
    })
      .then((response) => response.json())
      .then((data) => {
        setTasks(tasks.map((t) => (t.id === data.id ? data : t)));
      })
      .catch((error) => console.error("Error updating task:", error));
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2 style={{ color: "#333", marginBottom: "20px" }}>Task Overview</h2>

      <div style={{ display: "flex", justifyContent: "space-around", gap: "20px" }}>
        {/* Completed Tasks */}
        <div
          style={{
            width: "45%",
            background: "#d4edda",
            padding: "15px",
            borderRadius: "10px",
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ color: "#155724" }}>Completed Tasks ✅</h3>
          {tasks.filter((task) => task.completed).length > 0 ? (
            tasks.filter((task) => task.completed).map((task) => (
              <div
                key={task.id}
                style={{
                  background: "white",
                  padding: "10px",
                  margin: "10px 0",
                  borderRadius: "5px",
                  boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.1)",
                }}
              >
                <h4 style={{ marginBottom: "5px" }}>{task.title}</h4>
                <p style={{ fontSize: "14px", color: "#555" }}>{task.description}</p>
                <button
                  onClick={() => toggleCompletion(task)}
                  style={{
                    marginTop: "5px",
                    padding: "5px 10px",
                    background: "#dc3545",
                    color: "white",
                    border: "none",
                    borderRadius: "3px",
                    cursor: "pointer",
                  }}
                >
                  Mark Incomplete ❌
                </button>
              </div>
            ))
          ) : (
            <p>No completed tasks.</p>
          )}
        </div>

        {/* Incomplete Tasks */}
        <div
          style={{
            width: "45%",
            background: "#f8d7da",
            padding: "15px",
            borderRadius: "10px",
            boxShadow: "0px 0px 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h3 style={{ color: "#721c24" }}>Incomplete Tasks ❌</h3>
          {tasks.filter((task) => !task.completed).length > 0 ? (
            tasks.filter((task) => !task.completed).map((task) => (
              <div
                key={task.id}
                style={{
                  background: "white",
                  padding: "10px",
                  margin: "10px 0",
                  borderRadius: "5px",
                  boxShadow: "2px 2px 5px rgba(0, 0, 0, 0.1)",
                }}
              >
                <h4 style={{ marginBottom: "5px" }}>{task.title}</h4>
                <p style={{ fontSize: "14px", color: "#555" }}>{task.description}</p>
                <button
                  onClick={() => toggleCompletion(task)}
                  style={{
                    marginTop: "5px",
                    padding: "5px 10px",
                    background: "#28a745",
                    color: "white",
                    border: "none",
                    borderRadius: "3px",
                    cursor: "pointer",
                  }}
                >
                  Mark Complete ✅
                </button>
              </div>
            ))
          ) : (
            <p>No incomplete tasks.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
