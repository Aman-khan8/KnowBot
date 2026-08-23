import api from './api'

/**
 * POST /api/users/signup
 * Body: { name, email, password }
 * Response data: { user: { id, name, email } }
 */
export const signup = async (name, email, password) => {
  const res = await api.post('/users/signup', { name, email, password })
  return res.data
}

/**
 * POST /api/users/login
 * Body: { email, password }
 * Response data: { user: { id } }
 */
export const login = async (email, password) => {
  const res = await api.post('/users/login', { email, password })
  return res.data
}

/**
 * POST /api/users/logout
 * Clears the httpOnly JWT cookie server-side.
 */
export const logoutRequest = async () => {
  const res = await api.post('/users/logout')
  return res.data
}

/**
 * GET /api/users/me
 * Returns: { id, name, email, created_at }
 */
export const getCurrentUser = async () => {
  const res = await api.get('/users/me')
  return res.data
}
