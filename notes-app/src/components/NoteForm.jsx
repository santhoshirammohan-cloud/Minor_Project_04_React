import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const categories = ['Personal', 'Study', 'Work', 'Ideas'];

export default function NoteForm({ initialNote, onSave, onClose }) {
  const [title, setTitle] = useState(initialNote?.title || '');
  const [content, setContent] = useState(initialNote?.content || '');
  const [category, setCategory] = useState(initialNote?.category || 'Personal');

  useEffect(() => {
    setTitle(initialNote?.title || '');
    setContent(initialNote?.content || '');
    setCategory(initialNote?.category || 'Personal');
  }, [initialNote]);

  const submit = (event) => {
    event.preventDefault();
    if (!title.trim() || !content.trim()) return;
    onSave({ title: title.trim(), content: content.trim(), category });
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="note-modal" onSubmit={submit}>
        <div className="modal-heading"><div><span className="overline">YOUR NOTEBOOK</span><h2>{initialNote ? 'Edit note' : 'New note'}</h2></div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close"><X /></button></div>
        <label>Title<input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Give your note a title" maxLength={90} required autoFocus /></label>
        <label>Category<select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select></label>
        <label>Your note<textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Start writing..." rows={7} required /></label>
        <div className="modal-actions"><button type="button" className="cancel-btn" onClick={onClose}>Cancel</button><button className="save-btn" type="submit">Save note</button></div>
      </form>
    </div>
  );
}
