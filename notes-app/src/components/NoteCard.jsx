import { Clock3, Pencil, Trash2 } from 'lucide-react';

export default function NoteCard({ note, onEdit, onDelete }) {
  const date = new Date(note.updatedAt).toLocaleDateString(undefined,
    { month: 'short', day: 'numeric', year: 'numeric' });
  return (
    <article className={`note-card tone-${note.tone}`}>
      <div className="note-card-top">
        <span className="category-pill">{note.category}</span>
        <div className="note-actions">
          <button onClick={() => onEdit(note)} aria-label="Edit note"><Pencil size={16} /></button>
          <button onClick={() => onDelete(note.id)} aria-label="Delete note"><Trash2 size={16} /></button>
        </div>
      </div>
      <h3>{note.title}</h3>
      <p className="note-preview">{note.content}</p>
      <div className="note-date"><Clock3 size={13} /> Updated {date}</div>
    </article>
  );
}
