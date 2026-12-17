
import React, { useMemo, useState } from "react";
import "./NotesManager.css";

export default function NotesManager({ notes = [], setNotes }) {
  const [search, setSearch] = useState("");
  const [companyFilter, setCompanyFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const companies = [
    "All",
    "MarketPlusAI",
    "Pure Reach Connect",
    "MetaX",
  ];

  useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));

  window.dispatchEvent(
    new Event("bcc-data-updated")
  );
}, [notes]);

  const getText = (note) =>
    note.content ?? note.text ?? note.description ?? "";

  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const text = getText(note).toLowerCase();
      const company = (note.company || "").toLowerCase();
      const query = search.toLowerCase();

      const matchesSearch =
        text.includes(query) || company.includes(query);

      const matchesCompany =
        companyFilter === "All" ||
        note.company === companyFilter;

      return matchesSearch && matchesCompany;
    });
  }, [notes, search, companyFilter]);

  const startEditing = (note) => {
    setEditingId(note.id);
    setEditText(getText(note));
  };

  const saveEdit = (note) => {
    if (!editText.trim()) return;

    setNotes((previous) =>
      previous.map((item) => {
        if (item.id !== note.id) return item;

        if ("content" in item) {
          return { ...item, content: editText.trim() };
        }

        if ("description" in item) {
          return { ...item, description: editText.trim() };
        }

        return { ...item, text: editText.trim() };
      })
    );

    setEditingId(null);
    setEditText("");
  };

  const deleteNote = (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    setNotes((previous) =>
      previous.filter((note) => note.id !== id)
    );
  };

  return (
    <section className="notes-manager">
      <div className="notes-header">
        <div>
          <h2>Notes Management</h2>
          <p>Organize, search and manage your notes.</p>
        </div>

        <span className="notes-count">
          {filteredNotes.length} Notes
        </span>
      </div>

      <div className="notes-controls">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
        >
          {companies.map((company) => (
            <option key={company} value={company}>
              {company === "All" ? "All Companies" : company}
            </option>
          ))}
        </select>
      </div>

      <div className="managed-notes">
        {filteredNotes.length === 0 ? (
          <div className="notes-empty">
            <h3>No notes found</h3>
            <p>Try another search or create a new note.</p>
          </div>
        ) : (
          filteredNotes.map((note) => (
            <article className="managed-note" key={note.id}>
              <div className="managed-note-top">
                <span className="note-company">
                  {note.company || "General"}
                </span>

                <span className="note-date">
                  {note.createdAt
                    ? new Date(note.createdAt).toLocaleDateString()
                    : note.date || ""}
                </span>
              </div>

              {editingId === note.id ? (
                <div className="note-edit-area">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    rows={4}
                    autoFocus
                  />

                  <div className="note-actions">
                    <button onClick={() => saveEdit(note)}>
                      Save Changes
                    </button>

                    <button
                      className="cancel-note"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="managed-note-content">
                    {getText(note)}
                  </p>

                  <div className="note-actions">
                    <button onClick={() => startEditing(note)}>
                      Edit
                    </button>

                    <button
                      className="delete-note"
                      onClick={() => deleteNote(note.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </article>
          ))
        )}
      </div>
    </section>
  );
}
