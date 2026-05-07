import { api } from './api'

async function listProjects(clientId) {
  const query = clientId ? `?clientId=${encodeURIComponent(clientId)}` : ''
  const result = await api.get(`/projects${query}`)
  return result.projects
}

async function getProject(id) {
  const result = await api.get(`/projects/${id}`)
  return result.project
}

async function createProject(payload) {
  const result = await api.post('/projects', payload)
  return result.project
}

async function updateProject(id, payload) {
  const result = await api.put(`/projects/${id}`, payload)
  return result.project
}

async function deleteProject(id) {
  await api.delete(`/projects/${id}`)
}

export const projectService = {
  listProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
}
