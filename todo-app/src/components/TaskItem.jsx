import { useState } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const save = () => {
    if (draft.trim()) onEdit(task.id, draft.trim());
    setEditing(false);
  };

  return (
    <article className={`task-item ${task.completed ? 'is-complete' : ''}`}>
      <button className={`check-btn ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)} aria-label="Toggle completion">
        {task.completed && <Check size={15} />}
      </button>
      <div className="task-copy">
        {editing ? (
          <div className="edit-line">
            <input value={draft} onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && save()} autoFocus />
            <button className="icon-btn" onClick={save} aria-label="Save edit"><Check size={17} /></button>
            <button className="icon-btn" onClick={() => { setDraft(task.title); setEditing(false); }} aria-label="Cancel"><X size={17} /></button>
          </div>
        ) : <strong>{task.title}</strong>}
        <span className="task-meta">
          {task.completed ? 'Completed' : 'Pending'}
          {task.dueDate && ` · Due ${new Date(`${task.dueDate}T00:00:00`).toLocaleDateString()}`}
        </span>
      </div>
      <div className="task-actions">
        <button className="icon-btn" onClick={() => setEditing(true)} aria-label="Edit task"><Pencil size={17} /></button>
        <button className="icon-btn danger" onClick={() => onDelete(task.id)} aria-label="Delete task"><Trash2 size={17} /></button>
      </div>
    </article>
  );
}
