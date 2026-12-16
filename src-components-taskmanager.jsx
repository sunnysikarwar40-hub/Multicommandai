
import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      setError("");
      const data = await api.getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleAddTask(e) {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await api.createTask({
        title: title.trim(),
        priority,
      });

      setTitle("");
      setPriority("Medium");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleStatusChange(id, status) {
    try {
      await api.updateTask(id, status);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      await api.deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Loading tasks...</p>;

  return (
    <section className="task-manager">
      <h2>Task Management</h2>

      {error && <p role="alert">{error}</p>}

      <form onSubmit={handleAddTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title"
          required
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button type="submit">Add Task</button>
      </form>

      {tasks.length === 0 ? (
        <p>No tasks available. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <article key={task.id} className="task-card">
            <div>
              <h3>{task.title}</h3>
              <p>Priority: {task.priority}</p>
              <p>Status: {task.status}</p>
            </div>

            <select
              value={task.status}
              onChange={(e) =>
                handleStatusChange(task.id, e.target.value)
              }
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <button onClick={() => handleDelete(task.id)}>
              Delete
            </button>
          </article>
        ))
      )}
    </section>
  );
}
