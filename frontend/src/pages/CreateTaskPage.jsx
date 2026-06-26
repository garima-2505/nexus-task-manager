import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { taskService } from '../api/services'
import TaskForm from '../components/tasks/TaskForm'
import AppLayout from '../components/layout/AppLayout'
import Toast from '../components/ui/Toast'
import { useToast } from '../hooks/useToast'

export default function CreateTaskPage() {
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()
  const { toast, showToast } = useToast()

  const handleSave = async (formData) => {
    setSaving(true)
    try {
      await taskService.create(formData)
      showToast('Task created!')
      setTimeout(() => navigate('/tasks'), 800)
    } catch (e) {
      showToast(e.response?.data?.message || 'Failed to create task', 'error')
      setSaving(false)
    }
  }

  return (
    <AppLayout>
      <div className="fade-in" style={{ maxWidth:600 }}>
        <div className="mono" style={{ fontSize:'0.72rem', color:'var(--text-dim)', letterSpacing:'0.12em', marginBottom:6 }}>
          <span style={{color:'var(--accent-teal)'}}>// </span>NEW TASK
        </div>
        <h1 style={{ fontSize:'1.6rem', fontWeight:700, marginBottom:24 }}>Create Task</h1>

        <div style={{
          background:'var(--bg-panel)',
          border:'1px solid var(--border-mid)',
          borderRadius:'var(--radius-lg)',
          padding:28
        }}>
          <TaskForm
            task={null}
            onSubmit={handleSave}
            onClose={() => navigate(-1)}
            loading={saving}
          />
        </div>
      </div>
      <Toast toast={toast} />
    </AppLayout>
  )
}
