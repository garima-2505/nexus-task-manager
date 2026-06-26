import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="loader-wrap" style={{ minHeight: '100vh' }}>
        <div className="loader" />
      </div>
    )
  }

  if (!user) return <Navigate to="/login" replace />
  if (adminOnly && user.role !== 'ROLE_ADMIN') return <Navigate to="/dashboard" replace />

  return children
}
