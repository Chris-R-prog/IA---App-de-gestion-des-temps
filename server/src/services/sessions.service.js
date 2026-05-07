const { and, desc, eq, inArray, gte, lt } = require("drizzle-orm");

const { db, schema } = require("../db");

const { categories, clients, projects, sessions, timeEntries } = schema;

function createHttpError(statusCode, message, name = "Error") {
  const error = new Error(message);
  error.name = name;
  error.statusCode = statusCode;
  return error;
}

function serializeDate(value) {
  return value instanceof Date ? value.toISOString() : value;
}

function toPublicSession(row, entries = []) {
  return {
    id: row.session.id,
    userId: row.session.userId,
    title: row.session.title,
    clientId: row.session.clientId,
    projectId: row.session.projectId,
    startedAt: serializeDate(row.session.startedAt),
    endedAt: serializeDate(row.session.endedAt),
    totalSeconds: row.session.totalSeconds,
    createdAt: serializeDate(row.session.createdAt),
    client: row.client,
    project: row.project,
    timeEntries: entries,
  };
}

async function assertClientAndProject(userId, clientId, projectId) {
  const [client] = await db
    .select({ id: clients.id })
    .from(clients)
    .where(and(eq(clients.id, clientId), eq(clients.userId, userId)))
    .limit(1);

  if (!client) {
    throw createHttpError(404, "Client not found", "Not Found");
  }

  const [project] = await db
    .select({ id: projects.id, clientId: projects.clientId })
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.userId, userId)))
    .limit(1);

  if (!project) {
    throw createHttpError(404, "Project not found", "Not Found");
  }

  if (project.clientId !== clientId) {
    throw createHttpError(
      400,
      "Project is not linked to this client",
      "Validation Error",
    );
  }
}

async function assertCategoriesExist(categoryIds) {
  const uniqueCategoryIds = [...new Set(categoryIds)];
  const rows = await db
    .select({ id: categories.id })
    .from(categories)
    .where(inArray(categories.id, uniqueCategoryIds));

  if (rows.length !== uniqueCategoryIds.length) {
    throw createHttpError(
      400,
      "One or more categories do not exist",
      "Validation Error",
    );
  }
}

async function getInsertedSession(userId) {
  const [session] = await db
    .select()
    .from(sessions)
    .where(eq(sessions.userId, userId))
    .orderBy(desc(sessions.id))
    .limit(1);

  return session;
}

async function createSession(userId, payload) {
  await assertClientAndProject(userId, payload.clientId, payload.projectId);
  await assertCategoriesExist(
    payload.timeEntries.map((entry) => entry.categoryId),
  );

  await db.insert(sessions).values({
    userId,
    title: payload.title || null,
    clientId: payload.clientId,
    projectId: payload.projectId,
    startedAt: payload.startedAt,
    endedAt: payload.endedAt,
    totalSeconds: payload.totalSeconds,
  });

  const session = await getInsertedSession(userId);

  await db.insert(timeEntries).values(
    payload.timeEntries.map((entry) => ({
      sessionId: session.id,
      categoryId: entry.categoryId,
      durationSeconds: entry.durationSeconds,
    })),
  );

  return getSessionById(userId, session.id);
}

async function listSessions(userId, filters = {}) {
  const whereConditions = [eq(sessions.userId, userId)];

  // Add clientId filter
  if (filters.clientId) {
    whereConditions.push(eq(sessions.clientId, filters.clientId));
  }

  // Add projectId filter
  if (filters.projectId) {
    whereConditions.push(eq(sessions.projectId, filters.projectId));
  }

  // Add date range filters
  if (filters.from) {
    whereConditions.push(gte(sessions.startedAt, filters.from));
  }

  if (filters.to) {
    // Add 1 day to include the entire day
    const toEndOfDay = new Date(filters.to);
    toEndOfDay.setDate(toEndOfDay.getDate() + 1);
    whereConditions.push(lt(sessions.startedAt, toEndOfDay));
  }

  // Get sessions with base filters
  let rows = await db
    .select({
      session: sessions,
      client: {
        id: clients.id,
        name: clients.name,
        hourlyRate: clients.hourlyRate,
      },
      project: {
        id: projects.id,
        name: projects.name,
      },
    })
    .from(sessions)
    .leftJoin(clients, eq(sessions.clientId, clients.id))
    .leftJoin(projects, eq(sessions.projectId, projects.id))
    .where(and(...whereConditions))
    .orderBy(desc(sessions.startedAt));

  const entries = await listTimeEntriesForSessions(
    rows.map((row) => row.session.id),
  );

  // Apply category filter and search filter on result set
  let results = rows.map((row) =>
    toPublicSession(row, entries[row.session.id] || []),
  );

  // Filter by categoryId if provided
  if (filters.categoryId) {
    results = results.filter((session) =>
      session.timeEntries.some(
        (entry) => entry.categoryId === filters.categoryId,
      ),
    );
  }

  // Filter by search text if provided
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    results = results.filter(
      (session) =>
        (session.title && session.title.toLowerCase().includes(searchLower)) ||
        (session.project?.name &&
          session.project.name.toLowerCase().includes(searchLower)) ||
        (session.client?.name &&
          session.client.name.toLowerCase().includes(searchLower)),
    );
  }

  return results;
}

async function getSessionById(userId, sessionId) {
  const [row] = await db
    .select({
      session: sessions,
      client: {
        id: clients.id,
        name: clients.name,
        hourlyRate: clients.hourlyRate,
      },
      project: {
        id: projects.id,
        name: projects.name,
      },
    })
    .from(sessions)
    .leftJoin(clients, eq(sessions.clientId, clients.id))
    .leftJoin(projects, eq(sessions.projectId, projects.id))
    .where(and(eq(sessions.id, sessionId), eq(sessions.userId, userId)))
    .limit(1);

  if (!row) {
    throw createHttpError(404, "Session not found", "Not Found");
  }

  const entries = await listTimeEntriesForSessions([sessionId]);

  return toPublicSession(row, entries[sessionId] || []);
}

async function listTimeEntriesForSessions(sessionIds) {
  if (sessionIds.length === 0) {
    return {};
  }

  const rows = await db
    .select({
      id: timeEntries.id,
      sessionId: timeEntries.sessionId,
      categoryId: timeEntries.categoryId,
      durationSeconds: timeEntries.durationSeconds,
      category: {
        id: categories.id,
        name: categories.name,
        color: categories.color,
        isSystem: categories.isSystem,
      },
    })
    .from(timeEntries)
    .leftJoin(categories, eq(timeEntries.categoryId, categories.id))
    .where(inArray(timeEntries.sessionId, sessionIds));

  return rows.reduce((groupedEntries, row) => {
    const entry = {
      id: row.id,
      sessionId: row.sessionId,
      categoryId: row.categoryId,
      durationSeconds: row.durationSeconds,
      category: row.category,
    };

    return {
      ...groupedEntries,
      [row.sessionId]: [...(groupedEntries[row.sessionId] || []), entry],
    };
  }, {});
}

module.exports = {
  createSession,
  listSessions,
  getSessionById,
};
