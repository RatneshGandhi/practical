import { useState } from "react";

function App() {
  // State to store the list of tasks and the current input value
  const [tasks, setTasks] = useState([
    { id: 1, text: "Revise React useState Hook" },
    { id: 2, text: "Practice Node.js File System" },
  ]);
  const [taskInput, setTaskInput] = useState("");

  const handleAddTask = (event) => {
    event.preventDefault();
    const trimmedTask = taskInput.trim();
    if (!trimmedTask) {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: trimmedTask,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTaskInput("");
  };

  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  return (
    <div className="container">
      <h1>Task Manager (useState)</h1>

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button type="submit">Add Task</button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks available. Add a task above!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span>{task.text}</span>
              <button
                type="button"
                className="delete-btn"
                onClick={() => handleDeleteTask(task.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
