import { useState, useEffect } from 'react'
import { adminService } from '../api/services'
import { BarChart3, ListChecks, Users, AlertTriangle, CheckCircle2, Clock, Zap } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'

const Bar = ({ label, value, max, color }) => (
  <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <span className="mono" style={{ fontSize:'0.72rem', color:'var(--text-dim)', letterSpacing:'0.06em' }}>{label}</span>
      <span className="mono" style={{ fontSize:'0.8rem', color, fontWeight:600 }}>{value}</span>
    </div>
    <div className="progress-bar" style={{ height:6 }}>
      <div style={{
        height:'100%',
        width: max ? `${(value/max)*100}%` : '0%',
        background: color,
        borderRadius:3,
        transition:'width 0.6s ease'
      }} />
    </div>
  </div>
)

export default function AdminStatsPage() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminService.getStats()
      .then(r => setStats(r.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <AppLayout><div className="loader-wrap"><div className="loader" /></div></AppLayout>
  if (!stats) return <AppLayout><p>Failed to load stats.</p></AppLayout>

  const taskMax = Math.max(stats.todoTasks, stats.inProgressTasks, stats.doneTasks, stats.blockedTasks, 1)
  const priorityMax = Math.max(stats.criticalTasks, stats.highPriorityTasks, 1)

  return (
    <AppLayout>
      <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:28, maxWidth:800 }}>
        <div>
          <div className="mono" style={{ fontSize:'0.72rem', color:'var(--text-dim)', letterSpacing:'0.12em', marginBottom:6 }}>
            <span style={{color:'var(--accent-amber)'}}>// </span>ADMIN PANEL
          </div>
          <h1 style={{ fontSize:'1.6rem', fontWeight:700, display:'flex', alignItems:'center', gap:10 }}>
            <BarChart3 size={22} color="var(--accent-amber)" /> System Analytics
          </h1>
        </div>

        {/* Overview cards */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(180px, 1fr))', gap:12 }}>
          {[
            { icon: Users,        label:'Total Users',    value: stats.totalUsers,      color:'var(--accent-amber)' },
            { icon: ListChecks,   label:'Total Tasks',    value: stats.totalTasks,      color:'var(--accent-teal)' },
            { icon: CheckCircle2, label:'Completed',      value: stats.doneTasks,       color:'#22C55E' },
            { icon: AlertTriangle,label:'Critical',       value: stats.criticalTasks,   color:'var(--accent-red)' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} style={{
              background:'var(--bg-card)',
              border:'1px solid var(--border)',
              borderRadius:'var(--radius-md)',
              padding:20,
              display:'flex',
              alignItems:'center',
              gap:14
            }}>
              <div style={{ width:42, height:42, borderRadius:10, background:`${color}18`, display:'flex', alignItems:'center', justifyContent:'center', color }}>
                <Icon size={20} />
              </div>
              <div>
                <div className="mono" style={{ fontSize:'1.6rem', fontWeight:700, color, lineHeight:1 }}>{value}</div>
                <div style={{ fontSize:'0.75rem', color:'var(--text-dim)', marginTop:4 }}>{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Status breakdown */}
        <div style={{
          background:'var(--bg-card)',
          border:'1px solid var(--border)',
          borderRadius:'var(--radius-md)',
          padding:24
        }}>
          <div className="mono" style={{ fontSize:'0.65rem', color:'var(--text-muted)', letterSpacing:'0.14em', marginBottom:20 }}>
            TASK STATUS BREAKDOWN
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <Bar label="TO DO"       value={stats.todoTasks}       max={taskMax} color="var(--text-dim)" />
            <Bar label="IN PROGRESS" value={stats.inProgressTasks} max={taskMax} color="var(--accent-teal)" />
            <Bar label="DONE"        value={stats.doneTasks}       max={taskMax} color="#22C55E" />
            <Bar label="BLOCKED"     value={stats.blockedTasks}    max={taskMax} color="var(--accent-red)" />
          </div>
        </div>

        {/* Priority breakdown */}
        <div style={{
          background:'var(--bg-card)',
          border:'1px solid var(--border)',
          borderRadius:'var(--radius-md)',
          padding:24
        }}>
          <div className="mono" style={{ fontSize:'0.65rem', color:'var(--text-muted)', letterSpacing:'0.14em', marginBottom:20 }}>
            PRIORITY DISTRIBUTION
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <Bar label="CRITICAL" value={stats.criticalTasks}    max={stats.totalTasks || 1} color="var(--accent-red)" />
            <Bar label="HIGH"     value={stats.highPriorityTasks} max={stats.totalTasks || 1} color="var(--accent-amber)" />
          </div>
          <div style={{ marginTop:16, padding:'12px 16px', background:'var(--bg-hover)', borderRadius:'var(--radius-sm)', fontSize:'0.82rem', color:'var(--text-dim)' }}>
            {stats.totalTasks
              ? `${Math.round((stats.doneTasks / stats.totalTasks) * 100)}% of all tasks are completed`
              : 'No tasks yet'}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}
