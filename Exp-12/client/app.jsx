const { useEffect, useState } = React;

// Change this URL when the backend is deployed online.
const API_URL = "http://localhost:5000/api/tasks";

function TaskApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [message, setMessage] = useState("Loading tasks...");

  async function loadTasks() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Could not load tasks.");
      const data = await response.json();
      setTasks(data);
      setMessage("");
    } catch (error) {
      setMessage("Start the Express backend to use this app.");
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();
    if (!newTask.trim()) return;

    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask.trim() })
    });

    if (response.ok) {
      setNewTask("");
      loadTasks();
    } else {
      setMessage("Could not add the task.");
    }
  }

  async function toggleTask(task) {
    await fetch(API_URL + "/" + task._id, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: task.title,
        completed: !task.completed
      })
    });
    loadTasks();
  }

  async function deleteTask(id) {
    await fetch(API_URL + "/" + id, { method: "DELETE" });
    loadTasks();
  }

  return (
    <div>
      <form onSubmit={addTask}>
        <input
          value={newTask}
          onChange={event => setNewTask(event.target.value)}
          placeholder="Enter a task"
          aria-label="New task"
        />
        <button type="submit">Add Task</button>
      </form>

      <p role="status">{message}</p>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
              {task.title}
            </span>
            <button onClick={() => toggleTask(task)}>
              {task.completed ? "Undo" : "Complete"}
            </button>
            <button className="delete" onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<TaskApp />);
