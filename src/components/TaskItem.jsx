import { useState } from 'react'
import { FaTrash, FaEdit, FaSave, FaTimes } from 'react-icons/fa'

const STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'done', label: 'Done' },
]

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description || '')
  const [status, setStatus] = useState(task.status)
  const [tags, setTags] = useState(Array.isArray(task.tags) ? task.tags : [])
  const [tagInput, setTagInput] = useState('')

  function handleSave() {
    const trimmed = title.trim()
    if (!trimmed) return
    onUpdate({ ...task, title: trimmed, description, status, tags, updatedAt: Date.now() })
    setIsEditing(false)
  }

  function handleCancel() {
    setIsEditing(false)
    setTitle(task.title)
    setDescription(task.description || '')
    setStatus(task.status)
    setTags(Array.isArray(task.tags) ? task.tags : [])
    setTagInput('')
  }

  function quickToggle() {
    // Simple cycle: todo -> in-progress -> done -> todo
    const next = task.status === 'todo' ? 'in-progress' : task.status === 'in-progress' ? 'done' : 'todo'
    onUpdate({ ...task, status: next, updatedAt: Date.now() })
  }

  return (
    <div className="p-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <div className="space-y-2">
            <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
            <textarea className="input min-h-20" value={description} onChange={(e) => setDescription(e.target.value)} />
            <select className="input" value={status} onChange={(e) => setStatus(e.target.value)}>
              {STATUS_OPTIONS.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
            <div className="flex flex-wrap items-center gap-2">
              {tags.map(tag => (
                <span key={tag} className="status-chip bg-gray-100 text-gray-700 border-gray-300">
                  {tag}
                  <button className="ml-1 text-gray-500" type="button" onClick={() => removeTag(tag)} title="Remove tag">×</button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                className="input"
                placeholder="Add tag and press Enter"
                value={tagInput}
                onChange={(e)=>setTagInput(e.target.value)}
                onKeyDown={(e)=>{ if (e.key === 'Enter') { e.preventDefault(); addTagFromInput(); } }}
              />
              <button className="btn btn-secondary" type="button" onClick={addTagFromInput}>Add tag</button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2">
              <button
                title="Toggle status"
                onClick={quickToggle}
                className={`status-chip ${
                  task.status === 'todo'
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : task.status === 'in-progress'
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                {task.status === 'todo' && 'To Do'}
                {task.status === 'in-progress' && 'In Progress'}
                {task.status === 'done' && 'Done'}
              </button>
              <h3 className="font-semibold truncate">{task.title}</h3>
            </div>
            {task.description ? (
              <p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">{task.description}</p>
            ) : null}
            {Array.isArray(task.tags) && task.tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {task.tags.map(tag => (
                  <span key={tag} className="status-chip bg-gray-100 text-gray-700 border-gray-300">{tag}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {isEditing ? (
          <>
            <button className="btn btn-primary" onClick={handleSave}><FaSave /> Save</button>
            <button className="btn btn-secondary" onClick={handleCancel}><FaTimes /> Cancel</button>
          </>
        ) : (
          <>
            <button className="btn btn-secondary" onClick={() => setIsEditing(true)}><FaEdit /> Edit</button>
            <button className="btn btn-danger" onClick={() => onDelete(task.id)}><FaTrash /> Delete</button>
          </>
        )}
      </div>
    </div>
  )
}
