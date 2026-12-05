import { useState, useEffect, useMemo } from "react";
import NoteForm from "./components/NoteForm";
import NoteCard from "./components/NoteCard";
import "./App.css";

const STORAGE_KEY = "syntecxhub_notes";

export default function App() {
  // useState with lazy initializer: load saved notes from localStorage
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [editingNote, setEditingNote] = useState(null);
  const [search, setSearch] = useState("");

  // Persist notes whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const saveNote = ({ title, content }) => {
    if (editingNote) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === editingNote.id
            ? { ...n, title, content, updatedAt: Date.now() }
            : n
        )
      );
      setEditingNote(null);
    } else {
      setNotes((prev) => [
        { id: crypto.randomUUID(), title, content, updatedAt: Date.now() },
        ...prev,
      ]);
    }
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (editingNote?.id === id) setEditingNote(null);
  };

  const visibleNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
    );
  }, [notes, search]);

  return (
    <div className="app">
      <header className="header">
        <h1>📝 Notes</h1>
        <p>Capture ideas. They stay saved, even after you close the tab.</p>
      </header>

      <NoteForm
        editingNote={editingNote}
        onSave={saveNote}
        onCancel={() => setEditingNote(null)}
      />

      <div className="toolbar">
        <input
          className="search"
          placeholder="🔍 Search notes…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <span className="count">
          {visibleNotes.length} note{visibleNotes.length !== 1 && "s"}
        </span>
      </div>

      {visibleNotes.length === 0 ? (
        <p className="empty">
          {notes.length === 0
            ? "No notes yet. Write your first one above!"
            : "No notes match your search."}
        </p>
      ) : (
        <div className="grid">
          {visibleNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={setEditingNote}
              onDelete={deleteNote}
            />
          ))}
        </div>
      )}
    </div>
  );
}