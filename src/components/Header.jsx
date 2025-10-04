export default function Header({ counts, active, onChange, query, onQueryChange, onExport, onImportFile, tags = [], tagFilter = '', onTagChange }) {
  const filters = [
    { key: 'all', label: 'All', classes: 'bg-gray-100 text-gray-700 border-gray-300' },
    { key: 'todo', label: 'To Do', classes: 'bg-blue-100 text-blue-700 border-blue-300' },
    { key: 'in-progress', label: 'In Progress', classes: 'bg-amber-100 text-amber-700 border-amber-300' },
    { key: 'done', label: 'Done', classes: 'bg-emerald-100 text-emerald-700 border-emerald-300' },
  ]

  return (
    <header className="container-app">
      <div className="panel p-4 sm:p-5 flex flex-col gap-3 sm:gap-4">
        {/* Top row: brand and chips */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <img src="/brand-logo.svg" alt="TaskMate" className="h-8 w-8 sm:h-10 sm:w-10 rounded-lg" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold">TaskMate</h1>
              <p className="text-sm text-gray-500">Stay organized. Track tasks with statuses and persistence.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1 sm:gap-2 justify-start sm:justify-end sm:max-w-[60%]">
            {filters.map(f => (
              <button
                key={f.key}
                className={`status-chip ${f.classes} ${active === f.key ? 'ring-2 ring-offset-1 sm:ring-offset-2 ring-blue-400' : ''} text-[10px] sm:text-xs px-2 py-1`}
                onClick={() => onChange && onChange(f.key)}
                aria-pressed={active === f.key}
                title={`Filter: ${f.label}`}
              >
                {f.label} {counts[f.key === 'in-progress' ? 'inProgress' : f.key] ?? 0}
              </button>
            ))}
          </div>
        </div>

        {/* Second row: search, tag filter, export/import */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 flex-1">
            <input
              value={query}
              onChange={(e) => onQueryChange && onQueryChange(e.target.value)}
              placeholder="Search tasks..."
              className="input w-full"
              aria-label="Search tasks"
            />
            {Array.isArray(tags) && tags.length > 0 && (
              <select
                className="input w-auto"
                value={tagFilter}
                onChange={(e)=> onTagChange && onTagChange(e.target.value)}
                aria-label="Filter by tag"
                title="Filter by tag"
              >
                <option value="">All tags</option>
                {tags.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button className="btn btn-secondary" onClick={onExport} title="Export tasks (JSON)">Export</button>
            <label className="btn btn-secondary cursor-pointer" title="Import tasks (JSON)">
              Import<input type="file" accept="application/json" className="hidden" onChange={(e)=>{ const f=e.target.files?.[0]; if (f && onImportFile) onImportFile(f); e.target.value=''; }} />
            </label>
          </div>
        </div>
      </div>
    </header>
  );
}
