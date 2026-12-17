
import React, { useEffect, useState } from "react";
import "./QuickAdd.css";

const STORAGE_KEY = "bcc_tasks";

const initialTasks = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export default function QuickAdd() {
  const [tasks, setTasks] = useState(initialTasks);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("Pure Reach Connect");
  const [priority, setPriority] = useState("Medium");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: title.trim(),
      company,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((previous) => [newTask, ...previous]);
    setTitle("");
    setPriority("Medium");
  };

  const toggleTask = (id) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    if (!window.confirm("Delete this task?")) return;

    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );

    if (editingId === id) setEditingId(null);
  };

  const editTask = (task) => {
    setEditingId(task.id);
    setTitle(task.title);
    setCompany(task.company);
    setPriority(task.priority);
  };

  const saveTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    setTasks((previous) =>
      previous.map((task) =>
        task.id === editingId
          ? {
              ...task,
              title: title.trim(),
              company,
              priority,
            }
          : task
      )
    );

    resetForm();
  };

  const resetForm = () => {
    setTitle("");
    setCompany("Pure Reach Connect");
    setPriority("Medium");
    setEditingId(null);
  };

  const visibleTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Completed" && task.completed) ||
      (filter === "Pending" && !task.completed) ||
      task.priority === filter ||
      task.company === filter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.company.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completedCount = tasks.filter((task) => task.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <section className="quickadd-container">
      <div className="quickadd-heading">
        <div>
          <h2>Task Management</h2>
          <p>Create, assign and track your business tasks.</p>
        </div>
        <span className="task-total">{tasks.length} Total Tasks</span>
      </div>

      <div className="task-stats">
        <div className="task-stat">
          <span>Total Tasks</span>
          <strong>{tasks.length}</strong>
        </div>
        <div className="task-stat">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </div>
        <div className="task-stat">
          <span>Completed</span>
          <strong>{completedCount}</strong>
        </div>
      </div>

      <form
        className="quickadd-form"
        onSubmit={editingId ? saveTask : addTask}
      >
        <h3>{editingId ? "Edit Task" : "Quick Add Task"}</h3>

        <input
          type="text"
          placeholder="Enter your task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="task-form-row">
          <select
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          >
            <option>Pure Reach Connect</option>
            <option>MarketPlusAI</option>
            <option>MetaX</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button type="submit" className="add-task-btn">
            {editingId ? "Save Changes" : "+ Add Task"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-task-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="task-list-heading">
        <h3>Your Tasks</h3>
        <span>{visibleTasks.length} displayed</span>
      </div>

      <div className="task-filters">
        <input
          type="search"
          placeholder="Search tasks or companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
          <option>Pure Reach Connect</option>
          <option>MarketPlusAI</option>
          <option>MetaX</option>
        </select>
      </div>

      <div className="task-list">
        {visibleTasks.length === 0 ? (
          <div className="empty-tasks">
            <h3>No tasks found</h3>
            <p>Add a new task or change your search filters.</p>
          </div>
        ) : (
          visibleTasks.map((task) => (
            <div
              className={`task-card ${task.completed ? "completed-task" : ""}`}
              key={task.id}
            >
              <div className="task-main">
                <button
                  type="button"
                  className={`task-check ${task.completed ? "checked" : ""}`}
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.completed ? "Reopen task" : "Complete task"}
                  title={task.completed ? "Reopen task" : "Complete task"}
                >
                  {task.completed ? "✓" : ""}
                </button>

                <div className="task-information">
                  <h4>{task.title}</h4>
                  <span>{task.company}</span>
                  <small>
                    Created: {new Date(task.createdAt).toLocaleDateString()}
                  </small>
                </div>
              </div>

              <div className="task-right">
                <span className={`priority-badge ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>

                <span className="task-status">
                  {task.completed ? "Completed" : "Pending"}
                </span>

                <div className="task-buttons">
                  <button type="button" onClick={() => editTask(task)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="task-delete"
                    onClick={() => deleteTask(task.id)}
                    <div className="tasks-section">
  {/* Keep your existing Tasks section content here */}
</div>
                  <div className="task-list">
  {/* Keep your existing task cards/items here */}
</div>
                  >
                  <div className="task-item">
  {/* Existing task details, buttons and controls */}
</div>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
