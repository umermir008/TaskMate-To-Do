// @typedef {{ id:string, title:string, description?:string, status:'todo'|'in-progress'|'done', createdAt:number, updatedAt:number }} Task

const KEY = 'todo.tasks.v1';

export function loadTasks() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    // Normalize legacy items to have tags array
    return Array.isArray(parsed) ? parsed.map(t => ({ ...t, tags: Array.isArray(t?.tags) ? t.tags : [] })) : [];
  } catch (e) {
    console.error('Failed to load tasks', e);
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks', e);
  }
}

export function createTask({ title, description = '', tags = [] }) {
  const now = Date.now();
  const id = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : String(now);
  return {
    id,
    title: title.trim(),
    description: description.trim(),
    status: 'todo',
    tags: Array.isArray(tags) ? tags : [],
    createdAt: now,
    updatedAt: now,
  };
}
