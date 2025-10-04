const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'todo', label: 'To Do' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
]

export default function TaskFilter({ active, onChange, counts }) {
  return (
    <section className="container-app mt-4">
      <div className="panel p-3 sm:p-4">
        <div className="flex flex-wrap gap-1 sm:gap-2">
          {FILTERS.map(f => {
            const isActive = active === f.key
            const base = 'btn'
            const variant = isActive ? 'btn-primary' : 'btn-secondary'
            const count = counts[f.key === 'in-progress' ? 'inProgress' : f.key] ?? 0
            return (
              <button
                key={f.key}
                className={`${base} ${variant} text-[10px] sm:text-xs px-2 py-1`}
                onClick={() => onChange(f.key)}
                aria-pressed={isActive}
              >
                {f.label} ({count})
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
