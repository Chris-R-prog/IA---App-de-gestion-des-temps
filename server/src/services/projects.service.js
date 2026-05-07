const { and, desc, eq } = require('drizzle-orm')

const { db, schema } = require('../db')

const { clients, projects } = schema

function createHttpError(statusCode, message, name = 'Error') {
  const error = new Error(message)
  error.name = name
  error.statusCode = statusCode
  return error
}

function toPublicProject(project) {
  if (!project) {
    return null
  }

  return {
    id: project.id,
    userId: project.userId,
    clientId: project.clientId,
    name: project.name,
    description: project.description,
    createdAt: project.createdAt,
  }
}

async function assertClientBelongsToUser(userId, clientId) {
  const [client] = await db
    .select({ id: clients.id })
    .from(clients)
    .where(and(eq(clients.id, clientId), eq(clients.userId, userId)))
    .limit(1)

  if (!client) {
    throw createHttpError(404, 'Client not found', 'Not Found')
  }
}

async function listProjects(userId, clientId) {
  if (clientId !== undefined) {
    await assertClientBelongsToUser(userId, clientId)
  }

  const filters = clientId === undefined
    ? eq(projects.userId, userId)
    : and(eq(projects.userId, userId), eq(projects.clientId, clientId))

  const rows = await db.select().from(projects).where(filters).orderBy(desc(projects.createdAt))

  return rows.map(toPublicProject)
}

async function getProjectById(userId, projectId) {
  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))
    .limit(1)

  if (!project) {
    throw createHttpError(404, 'Project not found', 'Not Found')
  }

  return toPublicProject(project)
}

async function createProject(userId, payload) {
  await assertClientBelongsToUser(userId, payload.clientId)

  await db.insert(projects).values({
    userId,
    clientId: payload.clientId,
    name: payload.name,
    description: payload.description || null,
  })

  const [project] = await db
    .select()
    .from(projects)
    .where(eq(projects.userId, userId))
    .orderBy(desc(projects.id))
    .limit(1)

  return toPublicProject(project)
}

async function updateProject(userId, projectId, payload) {
  await getProjectById(userId, projectId)

  if (payload.clientId !== undefined) {
    await assertClientBelongsToUser(userId, payload.clientId)
  }

  const values = {}

  if (payload.clientId !== undefined) {
    values.clientId = payload.clientId
  }

  if (payload.name !== undefined) {
    values.name = payload.name
  }

  if (payload.description !== undefined) {
    values.description = payload.description || null
  }

  await db
    .update(projects)
    .set(values)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))

  return getProjectById(userId, projectId)
}

async function deleteProject(userId, projectId) {
  await getProjectById(userId, projectId)

  await db.delete(projects).where(and(eq(projects.id, projectId), eq(projects.userId, userId)))
}

module.exports = {
  listProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
}
