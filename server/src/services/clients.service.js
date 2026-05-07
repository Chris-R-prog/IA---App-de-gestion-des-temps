const { and, desc, eq } = require('drizzle-orm')

const { db, schema } = require('../db')

const { clients } = schema

function createHttpError(statusCode, message, name = 'Error') {
  const error = new Error(message)
  error.name = name
  error.statusCode = statusCode
  return error
}

function toPublicClient(client) {
  if (!client) {
    return null
  }

  return {
    id: client.id,
    userId: client.userId,
    name: client.name,
    hourlyRate: client.hourlyRate === null ? null : Number(client.hourlyRate),
    createdAt: client.createdAt,
  }
}

async function listClients(userId) {
  const rows = await db.select().from(clients).where(eq(clients.userId, userId)).orderBy(desc(clients.createdAt))

  return rows.map(toPublicClient)
}

async function getClientById(userId, clientId) {
  const [client] = await db
    .select()
    .from(clients)
    .where(and(eq(clients.id, clientId), eq(clients.userId, userId)))
    .limit(1)

  if (!client) {
    throw createHttpError(404, 'Client not found', 'Not Found')
  }

  return toPublicClient(client)
}

async function createClient(userId, payload) {
  await db.insert(clients).values({
    userId,
    name: payload.name,
    hourlyRate: payload.hourlyRate === undefined ? null : String(payload.hourlyRate),
  })

  const [client] = await db
    .select()
    .from(clients)
    .where(eq(clients.userId, userId))
    .orderBy(desc(clients.id))
    .limit(1)

  return toPublicClient(client)
}

async function updateClient(userId, clientId, payload) {
  await getClientById(userId, clientId)

  const values = {}

  if (payload.name !== undefined) {
    values.name = payload.name
  }

  if (payload.hourlyRate !== undefined) {
    values.hourlyRate = payload.hourlyRate === null ? null : String(payload.hourlyRate)
  }

  await db
    .update(clients)
    .set(values)
    .where(and(eq(clients.id, clientId), eq(clients.userId, userId)))

  return getClientById(userId, clientId)
}

async function deleteClient(userId, clientId) {
  await getClientById(userId, clientId)

  await db.delete(clients).where(and(eq(clients.id, clientId), eq(clients.userId, userId)))
}

module.exports = {
  listClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient,
}
