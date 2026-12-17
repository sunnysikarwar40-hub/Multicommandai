
import React, { useEffect, useState } from "react";
import "./NotesManager.css";

const STORAGE_KEY = "bcc_notes";

const loadNotes = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

export default function NotesManager() {
  const [notes, setNotes] = useState(loadNotes);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [company, setCompany] = useState("Pure Reach Connect");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const resetForm = () => {
    setTitle("");
    setContent("");
    setCompany("Pure Reach Connect");
    setEditingId(null);
  };

  const saveNote = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    if (editingId) {
      setNotes((previous) =>
        previous.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
                company,
                updatedAt: new Date().toISOString(),
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        title: title.trim(),
        content: content.trim(),
        company,
        createdAt: new Date().toISOString(),
      };

      setNotes((previous) => [newNote, ...previous]);
    }

    resetForm();
  };

  const editNote = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setCompany(note.company);
  };

  const deleteNote = (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    setNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );

    if (editingId === id) resetForm();
  };

  const filteredNotes = notes.filter((note) => {
    const query = search.toLowerCase();

    const matchesSearch =
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query) ||
      note.company.toLowerCase().includes(query);

    const matchesCompany =
      filter === "All" || note.company === filter;

    return matchesSearch && matchesCompany;
  });

  return (
    <section className="notes-manager">
      <div className="notes-header">
        <div>
          <h2>Notes Management</h2>
          <p>Keep your business information organized.</p>
        </div>

        <span>{notes.length} Total Notes</span>
      </div>

      <form className="notes-form" onSubmit={saveNote}>
        <h3>{editingId ? "Edit Note" : "Create New Note"}</h3>

        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Write your notes here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          required
        />

        <div className="notes-form-actions">
          <select
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          >
            <option>Pure Reach Connect</option>
            <option>MarketPlusAI</option>
            <option>MetaX</option>
          </select>

          <button type="submit">
            {editingId ? "Save Changes" : "+ Add Note"}
          </button>

          {editingId && (
            <button type="button" className="note-cancel"
              onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="notes-toolbar">
        <input
          type="search"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Pure Reach Connect</option>
          <option>MarketPlusAI</option>
          <option>MetaX</option>
        </select>
      </div>

      <div className="notes-grid">
        {filteredNotes.length === 0 ? (
          <div className="notes-empty">
            <h3>No notes available</h3>
            <p>Create your first note or change your search.</p>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <article className="note-card" key={note.id}>
              <div className="note-card-header">
                <span>{note.company}</span>
                <small>
                  {new Date(note.createdAt).toLocaleDateString()}
                </small>
              </div>

              <h3>{note.title}</h3>
              <p>{note.content}</p>

              <div className="note-card-footer">
                <button onClick={() => editNote(note)}>
                  Edit
                </button>

                <button
                  className="note-delete"
                  onClick={() => deleteNote(note.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
<div className="notes-section">
  {/* Keep your existing Notes section content here */}
</div>
<div className="notes-list">
  {/* Keep your existing notes here */}
</div>
<div className="note-item">
  {/* Existing note details and action buttons */}
</div>
