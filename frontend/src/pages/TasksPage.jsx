import { useState, useEffect, useMemo } from 'react'
import { taskService } from '../api/services'
import { useAuth } from '../context/AuthContext'
import { Plus, Search, SlidersHorizontal } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import TaskCard from '../components/tasks/TaskCard'
import TaskForm from '../components/tasks/TaskForm'
import Toast from '../components/ui/Toast'
import { useToast } from '../hooks/useToast'
import './TasksPage.css'

const STATUSES = ['ALL', 'TODO', 'IN_PROGRESS', 'REVIEW', 'DONE', 'BLOCKED']
const PRIORITIES = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']

export default function TasksPage() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')
  const [priorityFilter, setPriorityFilter] = useState('ALL')
  const { toast, showToast } = useToast()

  const fetchTasks = async () => {
    try {
      const { data } = await taskService.getAll()
      setTasks(data)
    } catch { showToast('Failed to load tasks', 'error') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchTasks() }, [])

  const filtered = useMemo(() => tasks.filter(t => {
    const matchSearch = !search ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description?.toLowerCase().includes(search.toLowerCase()) ||
      t.tags?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'ALL' || t.status === statusFilter
    const matchPriority = priorityFilter === 'ALL' || t.priority === priorityFilter
    return matchSearch && matchStatus && matchPriority
  }), [tasks, search, statusFilter, priorityFilter])

  const handleSave = async (formData) => {
    setSaving(true)
    try {
      if (editTask) {
        await taskService.update(editTask.id, formData)
        showToast('Task updated successfully')
      } else {
        await taskService.create(formData)
        showToast('Task created successfully')
      }
      setFormOpen(false)
      setEditTask(null)
      fetchTasks()
    } catch (e) {
      showToast(e.response?.data?.message || 'Failed to save task', 'error')
    } finally { setSaving(false) }
  }

  const handleEdit = (task) => { setEditTask(task); setFormOpen(true) }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return
    try {
      await taskService.delete(id)
      showToast('Task deleted')
      fetchTasks()
    } catch { showToast('Failed to delete task', 'error') }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await taskService.updateStatus(id, status)
      showToast('Status updated')
      fetchTasks()
    } catch { showToast('Failed to update status', 'error') }
  }

  return (
    <AppLayout>
      <div className="tasks-page fade-in">
        <div className="tasks-header">
          <div>
            <div className="mono" style={{ fontSize:'0.72rem', color:'var(--text-dim)', letterSpacing:'0.12em', marginBottom:6 }}>
              <span style={{color:'var(--accent-teal)'}}>// </span>TASK REGISTRY
            </div>
            <h1 style={{ fontSize:'1.6rem', fontWeight:700 }}>All Tasks</h1>
            <p style={{ color:'var(--text-dim)', fontSize:'0.875rem', marginTop:4 }}>
              {filtered.length} of {tasks.length} tasks
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => { setEditTask(null); setFormOpen(true) }}>
            <Plus size={16} /> New Task
          </button>
        </div>

        <div className="tasks-filters">
          <div className="search-wrap">
            <Search size={15} color="var(--text-dim)" />
            <input
              className="search-input"
              placeholder="Search tasks, tags…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <SlidersHorizontal size={14} color="var(--text-dim)" />
            <div className="filter-tabs">
              {STATUSES.map(s => (
                <button
                  key={s}
                  className={`filter-tab${statusFilter === s ? ' active' : ''}`}
                  onClick={() => setStatusFilter(s)}
                >
                  {s.replace('_',' ')}
                </button>
              ))}
            </div>
          </div>
          <select
            className="select"
            style={{ width:140, padding:'7px 12px', fontSize:'0.82rem' }}
            value={priorityFilter}
            onChange={e => setPriorityFilter(e.target.value)}
          >
            {PRIORITIES.map(p => (
              <option key={p} value={p}>{p === 'ALL' ? 'All Priorities' : p}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="loader" /></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state" style={{ marginTop:40 }}>
            <div className="empty-state-icon"><Search size={40} /></div>
            <div className="empty-state-title">No tasks found</div>
            <div className="empty-state-desc">
              {tasks.length === 0 ? 'Create your first task to get started' : 'Try adjusting your filters'}
            </div>
          </div>
        ) : (
          <div className="tasks-grid">
            {filtered.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
                currentUserRole={user?.role}
              />
            ))}
          </div>
        )}
      </div>

      {formOpen && (
        <TaskForm
          task={editTask}
          onSubmit={handleSave}
          onClose={() => { setFormOpen(false); setEditTask(null) }}
          loading={saving}
        />
      )}
      <Toast toast={toast} />
    </AppLayout>
  )
}
