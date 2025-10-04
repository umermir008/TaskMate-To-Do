import TaskItem from './TaskItem'
import EmptyState from './EmptyState'
import { AnimatePresence, motion } from 'framer-motion'
import { DndContext, closestCenter, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, useSortable, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function SortableItem({ item, children }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: item.id })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <motion.li ref={setNodeRef} style={style} {...attributes} {...listeners}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.15 }}
      className="border-b last:border-b-0 border-gray-100"
    >
      {children}
    </motion.li>
  )
}

export default function TaskList({ tasks, onUpdate, onDelete, onReorder }) {
  if (!tasks.length) {
    return (
      <section className="container-app mt-4">
        <div className="panel">
          <EmptyState message="No tasks match this filter" />
        </div>
      </section>
    )
  }

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 150, tolerance: 5 } })
  )

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = tasks.findIndex(t => t.id === active.id)
    const newIndex = tasks.findIndex(t => t.id === over.id)
    if (oldIndex === -1 || newIndex === -1) return
    if (onReorder) {
      const ids = tasks.map(t => t.id)
      const newOrder = arrayMove(ids, oldIndex, newIndex)
      onReorder(newOrder)
    }
  }

  return (
    <section className="container-app mt-4">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          <ul className="panel p-2 sm:p-0">
            <AnimatePresence initial={false}>
              {tasks.map(t => (
                <SortableItem key={t.id} item={t}>
                  <TaskItem task={t} onUpdate={onUpdate} onDelete={onDelete} />
                </SortableItem>
              ))}
            </AnimatePresence>
          </ul>
        </SortableContext>
      </DndContext>
    </section>
  )
}
