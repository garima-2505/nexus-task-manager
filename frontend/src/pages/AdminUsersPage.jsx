import { useState, useEffect } from 'react'
import { adminService } from '../api/services'
import { Users, ShieldCheck, ShieldOff, UserCheck, UserX } from 'lucide-react'
import AppLayout from '../components/layout/AppLayout'
import Toast from '../components/ui/Toast'
import { useToast } from '../hooks/useToast'
import { format } from 'date-fns'

export default function AdminUsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const { toast, showToast } = useToast()

  const fetchUsers = async () => {
    try {
      const { data } = await adminService.getUsers()
      setUsers(data)
    } catch { showToast('Failed to load users', 'error') }
    finally { setLoading(false) }
  }

  useEffect(() => { fetchUsers() }, [])

  const toggleRole = async (id, currentRole) => {
    const newRole = currentRole === 'ROLE_ADMIN' ? 'ROLE_USER' : 'ROLE_ADMIN'
    try {
      await adminService.updateRole(id, newRole)
      showToast(`Role updated to ${newRole.replace('ROLE_', '')}`)
      fetchUsers()
    } catch { showToast('Failed to update role', 'error') }
  }

  const toggleActive = async (id) => {
    try {
      await adminService.toggleActive(id)
      showToast('User status updated')
      fetchUsers()
    } catch { showToast('Failed to update user', 'error') }
  }

  return (
    <AppLayout>
      <div className="fade-in" style={{ display:'flex', flexDirection:'column', gap:24 }}>
        <div>
          <div className="mono" style={{ fontSize:'0.72rem', color:'var(--text-dim)', letterSpacing:'0.12em', marginBottom:6 }}>
            <span style={{color:'var(--accent-amber)'}}>// </span>ADMIN PANEL
          </div>
          <h1 style={{ fontSize:'1.6rem', fontWeight:700, display:'flex', alignItems:'center', gap:10 }}>
            <Users size={22} color="var(--accent-amber)" /> User Management
          </h1>
          <p style={{ color:'var(--text-dim)', fontSize:'0.875rem', marginTop:4 }}>
            {users.length} registered users
          </p>
        </div>

        {loading ? (
          <div className="loader-wrap"><div className="loader" /></div>
        ) : (
          <div style={{
            background:'var(--bg-card)',
            border:'1px solid var(--border)',
            borderRadius:'var(--radius-md)',
            overflow:'hidden'
          }}>
            {/* Table header */}
            <div style={{
              display:'grid',
              gridTemplateColumns:'1fr 1fr auto auto auto',
              gap:16,
              padding:'10px 20px',
              borderBottom:'1px solid var(--border)',
              background:'var(--bg-deep)'
            }}>
              {['USER', 'EMAIL', 'ROLE', 'STATUS', 'ACTIONS'].map(h => (
                <div key={h} className="mono" style={{ fontSize:'0.62rem', color:'var(--text-muted)', letterSpacing:'0.1em' }}>
                  {h}
                </div>
              ))}
            </div>

            {users.map((u, idx) => (
              <div key={u.id} style={{
                display:'grid',
                gridTemplateColumns:'1fr 1fr auto auto auto',
                gap:16,
                padding:'14px 20px',
                alignItems:'center',
                borderBottom: idx < users.length - 1 ? '1px solid var(--border)' : 'none',
                transition:'background 0.15s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div>
                  <div style={{ fontWeight:600, fontSize:'0.9rem' }}>{u.fullName}</div>
                  <div className="mono" style={{ fontSize:'0.68rem', color:'var(--text-dim)', marginTop:2 }}>
                    ID #{u.id} · Joined {u.createdAt ? format(new Date(u.createdAt), 'MMM d, yyyy') : '—'}
                  </div>
                </div>
                <div style={{ fontSize:'0.85rem', color:'var(--text-secondary)' }}>{u.email}</div>
                <div>
                  <span style={{
                    padding:'3px 10px',
                    borderRadius:20,
                    fontSize:'0.7rem',
                    fontFamily:'var(--font-mono)',
                    fontWeight:600,
                    background: u.role === 'ROLE_ADMIN' ? 'rgba(245,166,35,0.12)' : 'rgba(61,142,255,0.12)',
                    color: u.role === 'ROLE_ADMIN' ? 'var(--accent-amber)' : 'var(--accent-blue)',
                    border: `1px solid ${u.role === 'ROLE_ADMIN' ? 'rgba(245,166,35,0.3)' : 'rgba(61,142,255,0.3)'}`,
                  }}>
                    {u.role === 'ROLE_ADMIN' ? '◆ ADMIN' : '◇ USER'}
                  </span>
                </div>
                <div>
                  <span style={{
                    padding:'3px 10px',
                    borderRadius:20,
                    fontSize:'0.7rem',
                    fontFamily:'var(--font-mono)',
                    background: u.active ? 'rgba(34,197,94,0.1)' : 'rgba(107,122,148,0.1)',
                    color: u.active ? '#22C55E' : 'var(--text-dim)',
                    border: `1px solid ${u.active ? 'rgba(34,197,94,0.3)' : 'rgba(107,122,148,0.2)'}`,
                  }}>
                    {u.active ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>
                <div style={{ display:'flex', gap:6 }}>
                  <button
                    className="btn btn-ghost btn-icon btn-sm"
                    onClick={() => toggleRole(u.id, u.role)}
                    title={u.role === 'ROLE_ADMIN' ? 'Demote to User' : 'Promote to Admin'}
                    style={{ color: u.role === 'ROLE_ADMIN' ? 'var(--accent-amber)' : 'var(--text-dim)' }}
                  >
                    {u.role === 'ROLE_ADMIN' ? <ShieldOff size={15} /> : <ShieldCheck size={15} />}
                  </button>
                  <button
                    className="btn btn-ghost btn-icon btn-sm"
                    onClick={() => toggleActive(u.id)}
                    title={u.active ? 'Deactivate User' : 'Activate User'}
                    style={{ color: u.active ? '#22C55E' : 'var(--text-dim)' }}
                  >
                    {u.active ? <UserX size={15} /> : <UserCheck size={15} />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Toast toast={toast} />
    </AppLayout>
  )
}
