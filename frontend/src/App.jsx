import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/auth/ProtectedRoute'

import LoginPage     from './pages/LoginPage'
import RegisterPage  from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import TasksPage     from './pages/TasksPage'
import MyTasksPage   from './pages/MyTasksPage'
import CreateTaskPage from './pages/CreateTaskPage'
import AdminUsersPage from './pages/AdminUsersPage'
import AdminStatsPage from './pages/AdminStatsPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login"    element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/tasks"     element={<ProtectedRoute><TasksPage /></ProtectedRoute>} />
          <Route path="/my-tasks"  element={<ProtectedRoute><MyTasksPage /></ProtectedRoute>} />
          <Route path="/create"    element={<ProtectedRoute><CreateTaskPage /></ProtectedRoute>} />

          {/* Admin only */}
          <Route path="/admin/users" element={<ProtectedRoute adminOnly><AdminUsersPage /></ProtectedRoute>} />
          <Route path="/admin/stats" element={<ProtectedRoute adminOnly><AdminStatsPage /></ProtectedRoute>} />

          {/* Default */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
