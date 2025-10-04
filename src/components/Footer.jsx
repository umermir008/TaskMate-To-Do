import { FaTrash } from 'react-icons/fa'

export default function Footer({ onClearAll, hasAny }) {
  return (
    <footer className="container-app my-6">
      <div className="panel p-3 sm:p-4 flex items-center justify-end">
        <button
          className="btn btn-danger disabled:opacity-50 h-9 w-9 sm:h-auto sm:w-auto"
          disabled={!hasAny}
          onClick={onClearAll}
          aria-label="Clear all tasks"
          title="Clear all"
        >
          <FaTrash />
        </button>
      </div>
    </footer>
  )
}
