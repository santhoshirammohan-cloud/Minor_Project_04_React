import { useEffect, useMemo, useState } from 'react';
import { BookOpen, FileText, Plus, StickyNote } from 'lucide-react';
import NoteCard from './components/NoteCard.jsx';
import NoteForm from './components/NoteForm.jsx';
import SearchBar from './components/SearchBar.jsx';

const STORAGE_KEY = 'papertrail-notes';
const tones = ['peach', 'lavender', 'mint', 'blue'];

export default function App() {
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  });
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const categories = useMemo(() => ['All', ...new Set(notes.map(({ category }) => category))], [notes]);
  const visibleNotes = notes.filter((note) => {
    const query = search.toLowerCase();
    const matchesSearch = `${note.title} ${note.content}`.toLowerCase().includes(query);
    return matchesSearch && (category === 'All' || note.category === category);
  });

  const openNew = () => { setEditingNote(null); setModalOpen(true); };
  const openEdit = (note) => { setEditingNote(note); setModalOpen(true); };
  const saveNote = ({ title, content, category: noteCategory }) => {
    const now = new Date().toISOString();
    if (editingNote) {
      const existingNote = notes.find((note) => note.id === editingNote.id);
      if (existingNote) {
        setNotes((current) => current.map((note) => note.id === editingNote.id
          ? { ...note, title, content, category: noteCategory, updatedAt: now } : note));
      }
    } else {
      const newNote = { id: crypto.randomUUID(), title, content, category: noteCategory,
        createdAt: now, updatedAt: now, tone: tones[notes.length % tones.length] };
      setNotes((current) => [newNote, ...current]);
    }
    setModalOpen(false);
    setEditingNote(null);
  };
  const deleteNote = (id) => setNotes((current) => current.filter((note) => note.id !== id));

  return (
    <main className="notes-page">
      <header className="notes-header">
        <a className="notes-brand" href="#"><span><BookOpen size={20} /></span> papertrail</a>
        <button className="new-note-btn" onClick={openNew}><Plus size={18} /> New note</button>
      </header>
      <section className="notes-intro">
        <div><p className="overline">A SPACE FOR YOUR THOUGHTS</p><h1>Your ideas,<br /><em>all in one place.</em></h1>
          <p className="intro-copy">Collect thoughts, keep little reminders, and make room for new ideas.</p></div>
        <div className="note-illustration"><StickyNote size={54} strokeWidth={1.2} /><span>write it down</span></div>
      </section>
      <section className="notes-toolbar">
        <div><h2>All notes <span>{notes.length}</span></h2><p>Everything you've been thinking about.</p></div>
        <SearchBar value={search} onChange={setSearch} />
      </section>
      <nav className="category-tabs" aria-label="Filter by category">
        {categories.map((item) => <button key={item} className={category === item ? 'selected' : ''}
          onClick={() => setCategory(item)}>{item}</button>)}
      </nav>
      {visibleNotes.length ? <section className="notes-grid">
        {visibleNotes.map((note) => <NoteCard key={note.id} note={note} onEdit={openEdit} onDelete={deleteNote} />)}
      </section> : <section className="notes-empty">
        <div><FileText size={28} /></div><h3>{search || category !== 'All' ? 'No matching notes' : 'Your notebook is waiting'}</h3>
        <p>{search || category !== 'All' ? 'Try a different search or category.' : 'Create your first note and keep your thoughts together.'}</p>
        {!search && category === 'All' && <button onClick={openNew}><Plus size={16} /> Create your first note</button>}
      </section>}
      <footer className="notes-footer">PAPERTRAIL <span>·</span> YOUR THOUGHTS, THOUGHTFULLY KEPT</footer>
      {modalOpen && <NoteForm initialNote={editingNote} onSave={saveNote}
        onClose={() => { setModalOpen(false); setEditingNote(null); }} />}
    </main>
  );
}
