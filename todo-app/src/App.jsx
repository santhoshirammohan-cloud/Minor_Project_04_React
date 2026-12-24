import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, ListTodo, Sparkles } from 'lucide-react';
import TaskForm from './components/TaskForm.jsx';
import TaskItem from './components/TaskItem.jsx';
import FilterBar from './components/FilterBar.jsx';

const STORAGE_KEY = 'daylist-tasks';

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  });
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const counts = useMemo(() => ({
    all: tasks.length,
    pending: tasks.filter(({ completed }) => !completed).length,
    completed: tasks.filter(({ completed }) => completed).length
  }), [tasks]);

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'Completed') return task.completed;
    if (filter === 'Pending') return !task.completed;
    return true;
  });

  const addTask = ({ title, dueDate }) => {
    const newTask = { id: crypto.randomUUID(), title, dueDate, completed: false };
    setTasks((current) => [newTask, ...current]);
  };
  const toggleTask = (id) => setTasks((current) =>
    current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  const deleteTask = (id) => setTasks((current) => current.filter((task) => task.id !== id));
  const editTask = (id, title) => setTasks((current) =>
    current.map((task) => task.id === id ? { ...task, title } : task));

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark"><ListTodo size={20} /></span> daylist</a>
        <span className="top-note"><Sparkles size={15} /> Make today count</span>
      </header>

      <section className="hero">
        <div>
          <p className="eyebrow">YOUR PERSONAL TASK SPACE</p>
          <h1>A little progress<br /><span>goes a long way.</span></h1>
          <p className="hero-sub">Keep your plans clear and your day moving.</p>
        </div>
        <div className="date-card">
          <CalendarDays size={21} />
          <span>{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
        </div>
      </section>

      <section className="stats-grid">
        <div className="stat-card"><span>Total tasks</span><strong>{counts.all}</strong><ListTodo /></div>
        <div className="stat-card"><span>Pending</span><strong>{counts.pending}</strong><CalendarDays /></div>
        <div className="stat-card"><span>Completed</span><strong>{counts.completed}</strong><CheckCircle2 /></div>
      </section>

      <section className="workspace">
        <div className="section-heading">
          <div><p className="eyebrow">TASK MANAGER</p><h2>Your tasks</h2></div>
          <span className="task-count">{counts.pending} left to do</span>
        </div>
        <TaskForm onAdd={addTask} />
        <FilterBar active={filter} onChange={setFilter} counts={counts} />
        <div className="task-list">
          {visibleTasks.length ? visibleTasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask}
              onDelete={deleteTask} onEdit={editTask} />
          )) : (
            <div className="empty-state">
              <div className="empty-icon"><CheckCircle2 size={26} /></div>
              <strong>{filter === 'All' ? 'Your list is clear' : `No ${filter.toLowerCase()} tasks`}</strong>
              <p>{filter === 'All' ? 'Add a task above to get started.' : 'Try another filter or add a new task.'}</p>
            </div>
          )}
        </div>
      </section>
      <footer>DAYLIST <span>·</span> A calmer way to plan your day</footer>
    </main>
  );
}
