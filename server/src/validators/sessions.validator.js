const { z } = require("zod");

const sessionSchema = z.object({
  title: z.string().trim().max(255).optional(),
  clientId: z.preprocess((value) => Number(value), z.number().int().positive()),
  projectId: z.preprocess(
    (value) => Number(value),
    z.number().int().positive(),
  ),
  startedAt: z.coerce.date(),
  endedAt: z.coerce.date(),
  totalSeconds: z.preprocess(
    (value) => Number(value),
    z.number().int().positive(),
  ),
  timeEntries: z
    .array(
      z.object({
        categoryId: z.preprocess(
          (value) => Number(value),
          z.number().int().positive(),
        ),
        durationSeconds: z.preprocess(
          (value) => Number(value),
          z.number().int().positive(),
        ),
      }),
    )
    .min(1),
});

const listSessionsFiltersSchema = z.object({
  clientId: z.preprocess(
    (value) => (value ? Number(value) : undefined),
    z.number().int().positive().optional(),
  ),
  projectId: z.preprocess(
    (value) => (value ? Number(value) : undefined),
    z.number().int().positive().optional(),
  ),
  categoryId: z.preprocess(
    (value) => (value ? Number(value) : undefined),
    z.number().int().positive().optional(),
  ),
  from: z.preprocess(
    (value) => (value ? new Date(value) : undefined),
    z.date().optional(),
  ),
  to: z.preprocess(
    (value) => (value ? new Date(value) : undefined),
    z.date().optional(),
  ),
  search: z.string().trim().max(255).optional(),
});

function validateSessionPayload(payload) {
  const result = sessionSchema.safeParse(payload);

  if (!result.success) {
    const error = new Error("Invalid session payload");
    error.name = "Validation Error";
    error.statusCode = 400;
    error.details = result.error.flatten();
    throw error;
  }

  const session = result.data;

  if (session.endedAt <= session.startedAt) {
    const error = new Error("endedAt must be after startedAt");
    error.name = "Validation Error";
    error.statusCode = 400;
    throw error;
  }

  const durationSum = session.timeEntries.reduce(
    (sum, entry) => sum + entry.durationSeconds,
    0,
  );

  if (durationSum !== session.totalSeconds) {
    const error = new Error("timeEntries duration must match totalSeconds");
    error.name = "Validation Error";
    error.statusCode = 400;
    throw error;
  }

  return session;
}

function validateSessionId(id) {
  const sessionId = Number(id);

  if (!Number.isInteger(sessionId) || sessionId <= 0) {
    const error = new Error("Invalid session id");
    error.name = "Validation Error";
    error.statusCode = 400;
    throw error;
  }

  return sessionId;
}

function validateListSessionsFilters(query) {
  const result = listSessionsFiltersSchema.safeParse(query);

  if (!result.success) {
    const error = new Error("Invalid query parameters");
    error.name = "Validation Error";
    error.statusCode = 400;
    error.details = result.error.flatten();
    throw error;
  }

  const filters = result.data;

  // Validate date range if both dates provided
  if (filters.from && filters.to && filters.to < filters.from) {
    const error = new Error("to date must be after from date");
    error.name = "Validation Error";
    error.statusCode = 400;
    throw error;
  }

  // Return only defined filters (clean up undefined values)
  return Object.fromEntries(
    Object.entries(filters).filter(
      ([, value]) => value !== undefined && value !== null,
    ),
  );
}

module.exports = {
  validateSessionPayload,
  validateSessionId,
  validateListSessionsFilters,
};
