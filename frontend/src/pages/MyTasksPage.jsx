import { useState, useEffect } from 'react'
import { taskService } from '../api/services'
import { useAuth } from '../context/AuthContext'
import { Zap, Plus } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import TaskCard from '../components/tasks/TaskCard'
import TaskForm from '../components/tasks/TaskForm'
import Toast from '../components/ui/Toast'
import { useToast } from '../hooks/useToast'

const STATUS_COLS = [
  { key: 'TODO',        label: 'To Do',       color: 'var(--text-dim)' },
  { key: 'IN_PROGRESS', label: 'In Progress',  color: 'var(--accent-teal)' },
  { key: 'REVIEW',      label: 'Review',       color: 'var(--accent-purple)' },
  { key: 'DONE',        label: 'Done',         color: '#22C55E' },
  { key: 'BLOCKED',     label: 'Blocked',      color: 'var(--accent-red)' },
]

export default function MyTasksPage() {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [saving, setSaving] = useState(false)
  const { toast, showToast } = useToast()

  const fetchTasks = async () => {
    try {
      const { data } = await taskService.getMy()
      setTasks(data)
    } catch { showToast('Failed to load tasks', 'error') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchTasks() }, [])

  const handleSave = async (formData) => {
    setSaving(true)
    try {
      if (editTask) {
        await taskService.update(editTask.id, formData)
        showToast('Task updated')
      } else {
        await taskService.create(formData)
        showToast('Task created')
      }
      setFormOpen(false)
      setEditTask(null)
      fetchTasks()
    } catch (e) {
      showToast(e.response?.data?.message || 'Save failed', 'error')
    } finally { setSaving(false) }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await taskService.updateStatus(id, status)
      showToast('Status updated')
      fetchTasks()
    } catch { showToast('Update failed', 'error') }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return
    try {
      await taskService.delete(id)
      showToast('Task deleted')
      fetchTasks()
    } catch { showToast('Delete failed', 'error') }
  }

  if (loading) return (
    <AppLayout><div className="loader-wrap"><div className="loader" /></div></AppLayout>
  )

  return (
    <AppLayout>
      <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:24 }}>
        <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between' }}>
          <div>
            <div className="mono" style={{ fontSize:'0.72rem', color:'var(--text-dim)', letterSpacing:'0.12em', marginBottom:6 }}>
              <span style={{color:'var(--accent-teal)'}}>// </span>MY ASSIGNMENTS
            </div>
            <h1 style={{ fontSize:'1.6rem', fontWeight:700, display:'flex', alignItems:'center', gap:10 }}>
              <Zap size={22} color="var(--accent-teal)" /> My Tasks
            </h1>
            <p style={{ color:'var(--text-dim)', fontSize:'0.875rem', marginTop:4 }}>
              {tasks.length} tasks assigned to you
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => { setEditTask(null); setFormOpen(true) }}>
            <Plus size={16} /> New Task
          </button>
        </div>

        {/* Kanban-style columns */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))', gap:14 }}>
          {STATUS_COLS.map(col => {
            const colTasks = tasks.filter(t => t.status === col.key)
            return (
              <div key={col.key} style={{
                background:'var(--bg-deep)',
                border:'1px solid var(--border)',
                borderRadius:'var(--radius-md)',
                overflow:'hidden'
              }}>
                {/* Column header */}
                <div style={{
                  padding:'10px 14px',
                  borderBottom:'1px solid var(--border)',
                  display:'flex',
                  alignItems:'center',
                  justifyContent:'space-between'
                }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:8, height:8, borderRadius:'50%', background:col.color }} />
                    <span className="mono" style={{ fontSize:'0.7rem', color:'var(--text-dim)', letterSpacing:'0.08em' }}>
                      {col.label.toUpperCase()}
                    </span>
                  </div>
                  <span className="mono" style={{ fontSize:'0.7rem', color:'var(--text-muted)' }}>
                    {colTasks.length}
                  </span>
                </div>

                {/* Column tasks */}
                <div style={{ padding:10, display:'flex', flexDirection:'column', gap:8, minHeight:120 }}>
                  {colTasks.length === 0 ? (
                    <div style={{ padding:'20px 0', textAlign:'center', color:'var(--text-muted)', fontSize:'0.78rem' }}>
                      Empty
                    </div>
                  ) : colTasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onEdit={t => { setEditTask(t); setFormOpen(true) }}
                      onDelete={handleDelete}
                      onStatusChange={handleStatusChange}
                      currentUserRole={user?.role}
                    />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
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
