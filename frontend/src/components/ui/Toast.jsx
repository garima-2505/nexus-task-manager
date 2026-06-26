import { CheckCircle, XCircle } from 'lucide-react'

export default function Toast({ toast }) {
  if (!toast) return null
  return (
    <div className={`toast toast-${toast.type}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {toast.type === 'success'
          ? <CheckCircle size={16} color="#22C55E" />
          : <XCircle size={16} color="var(--accent-red)" />}
        <span>{toast.message}</span>
      </div>
    </div>
  )
}
