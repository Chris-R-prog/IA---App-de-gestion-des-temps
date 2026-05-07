import { api } from "./api";

async function listSessions(filters = {}) {
  const params = new URLSearchParams();

  if (filters.clientId) params.append("clientId", filters.clientId);
  if (filters.projectId) params.append("projectId", filters.projectId);
  if (filters.categoryId) params.append("categoryId", filters.categoryId);
  if (filters.from) params.append("from", filters.from.toISOString());
  if (filters.to) params.append("to", filters.to.toISOString());
  if (filters.search) params.append("search", filters.search);

  const queryString = params.toString();
  const path = queryString ? `/sessions?${queryString}` : "/sessions";

  const result = await api.get(path);
  return result.sessions;
}

async function getSession(id) {
  const result = await api.get(`/sessions/${id}`);
  return result.session;
}

async function createSession(payload) {
  const result = await api.post("/sessions", payload);
  return result.session;
}

export const sessionService = {
  listSessions,
  getSession,
  createSession,
};
