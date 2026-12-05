import { useState, useRef, useEffect } from "react";

export default function NoteForm({ editingNote, onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const titleRef = useRef(null);

  // useRef: focus the input on load, and whenever edit mode starts/stops
  useEffect(() => {
    titleRef.current.focus();
  }, [editingNote]);

  // Fill the form when a note is selected for editing
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() && !content.trim()) {
      titleRef.current.focus();
      return;
    }
    onSave({ title: title.trim() || "Untitled", content: content.trim() });
    setTitle("");
    setContent("");
    titleRef.current.focus();
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        className="title-input"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Take a note…"
        rows={4}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <div className="actions">
        {editingNote && (
          <button type="button" className="btn-ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary">
          {editingNote ? "Update Note" : "Add Note"}
        </button>
      </div>
    </form>
  );
}