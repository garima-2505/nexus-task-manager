import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard, ListChecks, Plus, Users,
  BarChart3, LogOut, Zap, Settings
} from 'lucide-react'
import './Sidebar.css'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tasks',     icon: ListChecks,      label: 'All Tasks' },
  { to: '/my-tasks',  icon: Zap,             label: 'My Tasks' },
  { to: '/create',    icon: Plus,            label: 'New Task' },
]

const adminItems = [
  { to: '/admin/users', icon: Users,    label: 'Users' },
  { to: '/admin/stats', icon: BarChart3, label: 'Analytics' },
]

export default function Sidebar() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user?.fullName
    ?.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '??'

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-mark">
          <span className="logo-icon">⬡</span>
        </div>
        <div>
          <div className="logo-name">NEXUS</div>
          <div className="logo-tagline mono">Task OS</div>
        </div>
      </div>

      {/* System Status */}
      <div className="sidebar-status">
        <span className="status-dot" />
        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
          SYSTEM ONLINE
        </span>
      </div>

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label mono">WORKSPACE</div>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `nav-item${isActive ? ' nav-item-active' : ''}`
            }
          >
            <Icon size={16} />
            <span>{label}</span>
          </NavLink>
        ))}

        {isAdmin() && (
          <>
            <div className="nav-section-label mono" style={{ marginTop: 24 }}>
              ADMIN
            </div>
            {adminItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `nav-item nav-item-admin${isActive ? ' nav-item-active' : ''}`
                }
              >
                <Icon size={16} />
                <span>{label}</span>
              </NavLink>
            ))}
          </>
        )}
      </nav>

      {/* User Footer */}
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">{initials}</div>
          <div className="user-info">
            <div className="user-name">{user?.fullName}</div>
            <div className="user-role mono">
              {user?.role === 'ROLE_ADMIN' ? '◆ ADMIN' : '◇ USER'}
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-ghost btn-icon logout-btn" title="Logout">
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  )
}
