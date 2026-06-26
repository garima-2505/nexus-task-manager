import { Calendar, User, Tag, MoreVertical, Edit2, Trash2, CheckSquare } from 'lucide-react'
import { format } from 'date-fns'
import { useState } from 'react'
import './TaskCard.css'

const PRIORITY_MAP = {
  CRITICAL: 'critical',
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
}

const STATUS_LABEL = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  REVIEW: 'Review',
  DONE: 'Done',
  BLOCKED: 'Blocked',
}

export default function TaskCard({ task, onEdit, onDelete, onStatusChange, currentUserRole }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'DONE'

  return (
    <div className={`task-card fade-in${task.status === 'DONE' ? ' task-card-done' : ''}`}>
      {/* Priority stripe */}
      <div className={`priority-stripe priority-stripe-${PRIORITY_MAP[task.priority]}`} />

      <div className="task-card-inner">
        {/* Header row */}
        <div className="task-card-header">
          <div className="task-badges">
            <span className={`badge badge-${task.status?.toLowerCase()}`}>
              {STATUS_LABEL[task.status]}
            </span>
            <span className={`badge badge-${PRIORITY_MAP[task.priority]}`}>
              {task.priority}
            </span>
            {task.category && task.category !== 'GENERAL' && (
              <span className="badge badge-category">{task.category}</span>
            )}
          </div>

          {/* Action menu */}
          <div className="task-menu-wrap">
            <button
              className="btn btn-ghost btn-icon"
              onClick={() => setMenuOpen(o => !o)}
              style={{ padding: '4px' }}
            >
              <MoreVertical size={15} />
            </button>
            {menuOpen && (
              <div className="task-menu" onMouseLeave={() => setMenuOpen(false)}>
                <button className="task-menu-item" onClick={() => { onEdit(task); setMenuOpen(false) }}>
                  <Edit2 size={13} /> Edit
                </button>
                {task.status !== 'DONE' && (
                  <button
                    className="task-menu-item"
                    onClick={() => { onStatusChange(task.id, 'DONE'); setMenuOpen(false) }}
                  >
                    <CheckSquare size={13} /> Mark Done
                  </button>
                )}
                {(currentUserRole === 'ROLE_ADMIN') && (
                  <button
                    className="task-menu-item task-menu-danger"
                    onClick={() => { onDelete(task.id); setMenuOpen(false) }}
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="task-title">{task.title}</h3>

        {/* Description */}
        {task.description && (
          <p className="task-desc">{task.description}</p>
        )}

        {/* Progress */}
        {task.completionPercent > 0 && (
          <div style={{ marginTop: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                PROGRESS
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--accent-teal)', fontFamily: 'var(--font-mono)' }}>
                {task.completionPercent}%
              </span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${task.completionPercent}%` }} />
            </div>
          </div>
        )}

        {/* Tags */}
        {task.tags && (
          <div className="task-tags">
            <Tag size={11} color="var(--text-dim)" />
            {task.tags.split(',').map(t => (
              <span key={t} className="task-tag">{t.trim()}</span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="task-card-footer">
          <div className="task-meta">
            {task.dueDate && (
              <span className={`task-meta-item${isOverdue ? ' task-overdue' : ''}`}>
                <Calendar size={12} />
                {format(new Date(task.dueDate), 'MMM d')}
                {isOverdue && ' · OVERDUE'}
              </span>
            )}
            {task.assignedToName && (
              <span className="task-meta-item">
                <User size={12} />
                {task.assignedToName}
              </span>
            )}
          </div>
          <span className="task-creator mono">by {task.createdByName}</span>
        </div>
      </div>
    </div>
  )
}
