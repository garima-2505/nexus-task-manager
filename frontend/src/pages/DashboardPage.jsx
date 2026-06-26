import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { taskService, adminService } from '../api/services'
import { Link } from 'react-router-dom'
import {
  ListChecks, CheckCircle2, Clock, AlertTriangle,
  Zap, TrendingUp, Users, BarChart3, Plus, ArrowRight
} from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import './DashboardPage.css'

const StatCard = ({ icon: Icon, label, value, accent }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ background: `${accent}18`, color: accent }}>
      <Icon size={18} />
    </div>
    <div className="stat-body">
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label mono">{label}</div>
    </div>
  </div>
)

export default function DashboardPage() {
  const { user, isAdmin } = useAuth()
  const [stats, setStats] = useState(null)
  const [myTasks, setMyTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tasksRes = await taskService.getMy()
        setMyTasks(tasksRes.data)
        if (isAdmin()) {
          const statsRes = await adminService.getStats()
          setStats(statsRes.data)
        }
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const myTodo       = myTasks.filter(t => t.status === 'TODO').length
  const myInProgress = myTasks.filter(t => t.status === 'IN_PROGRESS').length
  const myDone       = myTasks.filter(t => t.status === 'DONE').length
  const myBlocked    = myTasks.filter(t => t.status === 'BLOCKED').length
  const myCompletion = myTasks.length
    ? Math.round(myTasks.reduce((s, t) => s + t.completionPercent, 0) / myTasks.length)
    : 0

  const recentTasks = [...myTasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5)

  const PRIORITY_COLOR = {
    CRITICAL: 'var(--accent-red)',
    HIGH: 'var(--accent-amber)',
    MEDIUM: 'var(--accent-blue)',
    LOW: 'var(--text-dim)'
  }

  if (loading) return (
    <AppLayout>
      <div className="loader-wrap"><div className="loader" /></div>
    </AppLayout>
  )

  return (
    <AppLayout>
      <div className="dashboard fade-in">
        <div className="dashboard-header">
          <div>
            <div className="dashboard-greeting mono">
              <span style={{ color: 'var(--accent-teal)' }}>// </span>
              MISSION CONTROL
            </div>
            <h1 className="dashboard-title">
              Welcome back, <span style={{color:'var(--accent-teal)'}}>{user?.fullName?.split(' ')[0]}</span>
            </h1>
            <p className="dashboard-sub">
              {isAdmin() ? 'Full system access · Admin console active' : 'Your personal task dashboard'}
            </p>
          </div>
          <Link to="/create" className="btn btn-primary">
            <Plus size={16} /> New Task
          </Link>
        </div>

        <section className="dashboard-section">
          <div className="section-label mono">MY WORKSPACE</div>
          <div className="stats-grid">
            <StatCard icon={ListChecks}    label="TOTAL TASKS"    value={myTasks.length}   accent="var(--accent-teal)" />
            <StatCard icon={Clock}         label="TO DO"          value={myTodo}           accent="var(--text-dim)" />
            <StatCard icon={Zap}           label="IN PROGRESS"    value={myInProgress}     accent="var(--accent-teal)" />
            <StatCard icon={CheckCircle2}  label="COMPLETED"      value={myDone}           accent="#22C55E" />
            <StatCard icon={AlertTriangle} label="BLOCKED"        value={myBlocked}        accent="var(--accent-red)" />
            <StatCard icon={TrendingUp}    label="AVG COMPLETION" value={`${myCompletion}%`} accent="var(--accent-blue)" />
          </div>
        </section>

        {isAdmin() && stats && (
          <section className="dashboard-section">
            <div className="section-label mono">SYSTEM OVERVIEW · ADMIN</div>
            <div className="stats-grid">
              <StatCard icon={Users}        label="TOTAL USERS"    value={stats.totalUsers}        accent="var(--accent-amber)" />
              <StatCard icon={Users}        label="ACTIVE USERS"   value={stats.activeUsers}       accent="#22C55E" />
              <StatCard icon={ListChecks}   label="ALL TASKS"      value={stats.totalTasks}        accent="var(--accent-teal)" />
              <StatCard icon={AlertTriangle} label="CRITICAL"      value={stats.criticalTasks}     accent="var(--accent-red)" />
              <StatCard icon={BarChart3}    label="HIGH PRIORITY"  value={stats.highPriorityTasks} accent="var(--accent-amber)" />
              <StatCard icon={CheckCircle2} label="DONE"           value={stats.doneTasks}         accent="#22C55E" />
            </div>
          </section>
        )}

        <section className="dashboard-section">
          <div className="section-header">
            <div className="section-label mono">RECENT ACTIVITY</div>
            <Link to="/my-tasks" className="btn btn-ghost btn-sm">
              View All <ArrowRight size={13} />
            </Link>
          </div>

          {recentTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><ListChecks size={36} /></div>
              <div className="empty-state-title">No tasks yet</div>
              <div className="empty-state-desc">Create your first task to get started</div>
              <Link to="/create" className="btn btn-primary btn-sm" style={{ marginTop: 8 }}>
                <Plus size={14} /> Create Task
              </Link>
            </div>
          ) : (
            <div className="recent-tasks">
              {recentTasks.map(task => (
                <div key={task.id} className="recent-task-row">
                  <div className="recent-task-dot" style={{ background: PRIORITY_COLOR[task.priority] }} />
                  <div className="recent-task-info">
                    <div className="recent-task-title">{task.title}</div>
                    <div className="recent-task-meta mono">{task.category} · {task.status.replace('_',' ')}</div>
                  </div>
                  <div className="recent-task-right">
                    {task.completionPercent > 0 && (
                      <span className="mono" style={{ fontSize:'0.72rem', color:'var(--accent-teal)' }}>
                        {task.completionPercent}%
                      </span>
                    )}
                    <span className={`badge badge-${task.status.toLowerCase()}`} style={{ fontSize:'0.68rem' }}>
                      {task.status.replace('_',' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  )
}
