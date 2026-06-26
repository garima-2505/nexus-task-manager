import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../api/services'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, UserPlus } from 'lucide-react'
import './AuthPage.css'

export default function RegisterPage() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { data } = await authService.register(form)
      login(data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-grid" />
      <div className="auth-container">
        <div className="auth-logo">
          <div className="auth-logo-icon">⬡</div>
          <div>
            <div className="auth-logo-name">NEXUS</div>
            <div className="auth-logo-sub mono">TASK OPERATING SYSTEM</div>
          </div>
        </div>

        <div className="auth-card">
          <div className="auth-card-header">
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">Join the NEXUS workspace</p>
          </div>

          {error && (
            <div className="auth-error"><span>⚠</span> {error}</div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="input"
                value={form.fullName}
                onChange={e => set('fullName', e.target.value)}
                placeholder="Your full name"
                required
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                className="input"
                type="email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                placeholder="you@nexus.io"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-with-icon">
                <input
                  className="input"
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  required
                  minLength={6}
                />
                <button type="button" className="input-icon-btn" onClick={() => setShowPw(s => !s)}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div style={{
              padding: '10px 14px',
              background: 'rgba(0,229,204,0.06)',
              border: '1px solid var(--border-glow)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem',
              color: 'var(--text-dim)'
            }}>
              💡 The first registered user automatically becomes ADMIN
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
              <UserPlus size={18} />
              {loading ? 'Creating Account…' : 'Join NEXUS'}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login" className="auth-link">Sign in</Link>
          </p>
        </div>

        <div className="auth-terminal mono">
          <span style={{color:'var(--accent-teal)'}}>nexus</span>
          <span style={{color:'var(--text-dim)'}}>@system</span>
          <span style={{color:'var(--text-muted)'}}>:~$ </span>
          <span style={{color:'var(--text-secondary)'}}>auth --register</span>
          <span className="cursor-blink">█</span>
        </div>
      </div>
    </div>
  )
}
