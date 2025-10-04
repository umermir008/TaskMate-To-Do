import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import TaskFilter from './components/TaskFilter'
import TaskList from './components/TaskList'
import Footer from './components/Footer'
import { loadTasks, saveTasks, createTask } from './lib/storage'
import { Toaster, toast } from 'react-hot-toast'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all') // 'all' | 'todo' | 'in-progress' | 'done'
  const [query, setQuery] = useState('')
  const [tagFilter, setTagFilter] = useState('') // '' means all

  // Load tasks from localStorage once and clear any leftover dark classes/styles
  useEffect(() => {
    setTasks(loadTasks())
    // Cleanup any global dark class or inline styles from older versions
    try {
      document.documentElement.classList.remove('dark')
      document.body.classList.remove('dark')
      document.body.style.backgroundColor = ''
      document.body.style.color = ''
    } catch {}
  }, [])

  // Persist on change
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  // Theme removed: always light

  const counts = useMemo(() => ({
    all: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  }), [tasks])

  const countsForFilter = useMemo(() => ({
    all: counts.all,
    todo: counts.todo,
    inProgress: counts.inProgress,
    done: counts.done,
  }), [counts])

  const allTags = useMemo(() => {
    const s = new Set()
    tasks.forEach(t => Array.isArray(t.tags) && t.tags.forEach(tag => s.add(tag)))
    return Array.from(s).sort((a,b)=>a.localeCompare(b))
  }, [tasks])

  const visibleTasks = useMemo(() => {
    const base = filter === 'all' ? tasks : tasks.filter(t => t.status === filter)
    const q = query.trim().toLowerCase()
    let out = base
    if (q) {
      out = out.filter(t =>
        (t.title && t.title.toLowerCase().includes(q)) ||
        (t.description && t.description.toLowerCase().includes(q))
      )
    }
    if (tagFilter) {
      out = out.filter(t => Array.isArray(t.tags) && t.tags.includes(tagFilter))
    }
    return out
  }, [tasks, filter, query, tagFilter])

  function handleAdd({ title, description }) {
    const t = createTask({ title, description })
    setTasks(prev => [t, ...prev])
    toast.success('Task added')
  }
  function handleUpdate(updated) {
    setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
    toast.success('Task updated')
  }

  function handleDelete(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
    toast('Task deleted', { icon: '🗑️' })
  }

  function handleClearAll() {
    if (!tasks.length) return
    const ok = window.confirm('Delete ALL tasks? This cannot be undone.')
    if (!ok) return
    setTasks([])
    toast('Cleared all tasks', { icon: '🧹' })
  }

  const hasAnyTasks = tasks.length > 0

  // Export tasks as JSON
  function handleExport() {
    try {
      const data = JSON.stringify(tasks, null, 2)
      const blob = new Blob([data], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      const ts = new Date().toISOString().slice(0,19).replace(/[:T]/g,'-')
      a.download = `taskmate-tasks-${ts}.json`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      toast.success('Exported tasks')
    } catch (e) {
      console.error('Export failed', e)
      toast.error('Export failed')
    }
  }

  // Import tasks from JSON file
  async function handleImportFile(file) {
    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      if (!Array.isArray(parsed)) throw new Error('Invalid format: not an array')
      // Simple validation: require id and title
      const cleaned = parsed.filter(t => t && typeof t.id === 'string' && typeof t.title === 'string')
      setTasks(cleaned)
      toast.success('Imported tasks')
    } catch (e) {
      console.error('Import failed', e)
      toast.error('Import failed: invalid JSON')
    }
  }

  // Reorder handler from DnD
  function handleReorder(newOrderIds) {
    setTasks(prev => {
      const map = new Map(prev.map(t => [t.id, t]))
      const ordered = newOrderIds.map(id => map.get(id)).filter(Boolean)
      // include any missing items at end (safety)
      const missing = prev.filter(t => !newOrderIds.includes(t.id))
      return [...ordered, ...missing]
    })
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Toaster position="top-right" />
      <Header
        counts={counts}
        active={filter}
        onChange={setFilter}
        query={query}
        onQueryChange={setQuery}
        onExport={handleExport}
        onImportFile={handleImportFile}
        tags={allTags}
        tagFilter={tagFilter}
        onTagChange={setTagFilter}
      />
      <TaskInput onAdd={handleAdd} />
      <TaskFilter active={filter} onChange={setFilter} counts={countsForFilter} />
      <TaskList tasks={visibleTasks} onUpdate={handleUpdate} onDelete={handleDelete} onReorder={handleReorder} />
      <Footer onClearAll={handleClearAll} hasAny={hasAnyTasks} />
    </div>
  )
}

export default App
