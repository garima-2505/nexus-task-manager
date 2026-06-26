import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { adminService } from '../../api/services'
import { useAuth } from '../../context/AuthContext'

const DEFAULT = {
  title: '', description: '', priority: 'MEDIUM',
  status: 'TODO', category: 'GENERAL',
  dueDate: '', assignedToId: '', tags: '', completionPercent: 0
}

export default function TaskForm({ task, onSubmit, onClose, loading }) {
  const { isAdmin } = useAuth()
  const [form, setForm] = useState(DEFAULT)
  const [users, setUsers] = useState([])

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'MEDIUM',
        status: task.status || 'TODO',
        category: task.category || 'GENERAL',
        dueDate: task.dueDate || '',
        assignedToId: task.assignedToId || '',
        tags: task.tags || '',
        completionPercent: task.completionPercent || 0,
      })
    }
  }, [task])

  useEffect(() => {
    if (isAdmin()) {
      adminService.getUsers().then(r => setUsers(r.data)).catch(() => {})
    }
  }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      assignedToId: form.assignedToId ? Number(form.assignedToId) : null,
      completionPercent: Number(form.completionPercent),
    }
    onSubmit(payload)
  }

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{task ? 'Edit Task' : 'Create New Task'}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            <div className="form-group">
              <label className="form-label">Title *</label>
              <input
                className="input"
                value={form.title}
                onChange={e => set('title', e.target.value)}
                placeholder="What needs to be done?"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                className="textarea"
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="Add details..."
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="select" value={form.priority} onChange={e => set('priority', e.target.value)}>
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="CRITICAL">Critical</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="select" value={form.status} onChange={e => set('status', e.target.value)}>
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="REVIEW">Review</option>
                  <option value="DONE">Done</option>
                  <option value="BLOCKED">Blocked</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="select" value={form.category} onChange={e => set('category', e.target.value)}>
                  {['GENERAL','FEATURE','BUG','RESEARCH','DOCUMENTATION','DEVOPS','MEETING','DESIGN'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="input"
                  value={form.dueDate}
                  onChange={e => set('dueDate', e.target.value)}
                  style={{ colorScheme: 'dark' }}
                />
              </div>
            </div>

            {isAdmin() && users.length > 0 && (
              <div className="form-group">
                <label className="form-label">Assign To</label>
                <select className="select" value={form.assignedToId} onChange={e => set('assignedToId', e.target.value)}>
                  <option value="">— Unassigned —</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.fullName} ({u.email})</option>
                  ))}
                </select>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Tags (comma separated)</label>
              <input
                className="input"
                value={form.tags}
                onChange={e => set('tags', e.target.value)}
                placeholder="frontend, api, urgent"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Completion — <span className="text-teal mono">{form.completionPercent}%</span>
              </label>
              <input
                type="range" min="0" max="100" step="5"
                value={form.completionPercent}
                onChange={e => set('completionPercent', e.target.value)}
                style={{ width: '100%', accentColor: 'var(--accent-teal)' }}
              />
            </div>

          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving…' : task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
