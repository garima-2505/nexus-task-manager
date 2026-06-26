import api from './axios'

// ─── Auth ──────────────────────────────────────────────
export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
}

// ─── Tasks ─────────────────────────────────────────────
export const taskService = {
  getAll: () => api.get('/tasks'),
  getMy: () => api.get('/tasks/my'),
  getById: (id) => api.get(`/tasks/${id}`),
  create: (data) => api.post('/tasks', data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  updateStatus: (id, status) => api.patch(`/tasks/${id}/status?status=${status}`),
  delete: (id) => api.delete(`/tasks/${id}`),
}

// ─── Admin ─────────────────────────────────────────────
export const adminService = {
  getUsers: () => api.get('/admin/users'),
  updateRole: (id, role) => api.put(`/admin/users/${id}/role?role=${role}`),
  toggleActive: (id) => api.put(`/admin/users/${id}/toggle-active`),
  getStats: () => api.get('/admin/stats'),
}
