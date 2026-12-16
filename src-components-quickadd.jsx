
import { useState } from "react";
import { createTask } from "../services/api";
import { createCompany } from "../services/companyApi";

export default function QuickAdd({ onAdded }) {
  const [type, setType] = useState("task");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (type === "task") {
        await createTask({
          title: title.trim(),
          description: description.trim(),
          priority
        });
      } else {
        await createCompany({
          name: title.trim(),
          industry: description.trim()
        });
      }

      setMessage(
        `${type === "task" ? "Task" : "Company"} added successfully!`
      );

      setTitle("");
      setDescription("");
      setPriority("Medium");

      if (onAdded) await onAdded();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="quick-add">
      <h2>Quick Add</h2>

      <div className="quick-add-tabs">
        <button
          type="button"
          onClick={() => setType("task")}
          aria-pressed={type === "task"}
        >
          Add Task
        </button>

        <button
          type="button"
          onClick={() => setType("company")}
          aria-pressed={type === "company"}
        >
          Add Company
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder={
            type === "task" ? "Task title" : "Company name"
          }
          required
        />

        <input
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder={
            type === "task" ? "Task description" : "Industry"
          }
        />

        {type === "task" && (
          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}
    </section>
  );
}
