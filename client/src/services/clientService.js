import { api } from './api'

async function listClients() {
  const result = await api.get('/clients')
  return result.clients
}

async function getClient(id) {
  const result = await api.get(`/clients/${id}`)
  return result.client
}

async function createClient(payload) {
  const result = await api.post('/clients', payload)
  return result.client
}

async function updateClient(id, payload) {
  const result = await api.put(`/clients/${id}`, payload)
  return result.client
}

async function deleteClient(id) {
  await api.delete(`/clients/${id}`)
}

export const clientService = {
  listClients,
  getClient,
  createClient,
  updateClient,
  deleteClient,
}
