import { api, clearStoredToken, setStoredToken } from './api'

async function register(email, password) {
  const result = await api.post('/auth/register', { email, password })
  setStoredToken(result.token)
  return result
}

async function login(email, password) {
  const result = await api.post('/auth/login', { email, password })
  setStoredToken(result.token)
  return result
}

async function getMe() {
  return api.get('/auth/me')
}

function logout() {
  clearStoredToken()
}

export const authService = {
  register,
  login,
  getMe,
  logout,
}
