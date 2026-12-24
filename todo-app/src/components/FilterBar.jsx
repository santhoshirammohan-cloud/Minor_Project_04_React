const filters = ['All', 'Pending', 'Completed'];

export default function FilterBar({ active, onChange, counts }) {
  return (
    <div className="filters" aria-label="Filter tasks">
      {filters.map((filter) => (
        <button key={filter} className={active === filter ? 'filter active' : 'filter'}
          onClick={() => onChange(filter)}>
          {filter}<span>{counts[filter.toLowerCase()]}</span>
        </button>
      ))}
    </div>
  );
}
