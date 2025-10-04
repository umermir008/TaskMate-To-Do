import { useState } from 'react'

export default function TaskInput({ onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd({ title: trimmed, description })
    setTitle('')
    setDescription('')
  }

  return (
    <section className="container-app mt-6">
      <form onSubmit={handleSubmit} className="panel p-3 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <input
            className="input"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            aria-label="Task title"
          />
          <button className="btn btn-primary h-10" type="submit" disabled={!title.trim()}>Add</button>
        </div>
        <textarea
          className="input min-h-24 sm:min-h-20"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          aria-label="Task description"
        />
      </form>
    </section>
  )
}
