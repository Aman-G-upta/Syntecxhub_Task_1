export default function NoteCard({ note, onEdit, onDelete }) {
  const date = new Date(note.updatedAt).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className="note">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <footer>
        <small>{date}</small>
        <div className="note-actions">
          <button onClick={() => onEdit(note)} aria-label="Edit note">
            ✏️
          </button>
          <button onClick={() => onDelete(note.id)} aria-label="Delete note">
            🗑️
          </button>
        </div>
      </footer>
    </article>
  );
}