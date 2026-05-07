const { z } = require('zod')

const projectSchema = z.object({
  clientId: z.preprocess((value) => Number(value), z.number().int().positive()),
  name: z.string().trim().min(2).max(150),
  description: z
    .string()
    .trim()
    .max(500)
    .optional()
    .transform((value) => (value === '' ? undefined : value)),
})

const updateProjectSchema = projectSchema.partial().refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field is required',
})

function validateProjectPayload(payload) {
  const result = projectSchema.safeParse(payload)

  if (!result.success) {
    throwValidationError(result.error)
  }

  return result.data
}

function validateProjectUpdatePayload(payload) {
  const result = updateProjectSchema.safeParse(payload)

  if (!result.success) {
    throwValidationError(result.error)
  }

  return result.data
}

function validateProjectId(id) {
  const projectId = Number(id)

  if (!Number.isInteger(projectId) || projectId <= 0) {
    const error = new Error('Invalid project id')
    error.name = 'Validation Error'
    error.statusCode = 400
    throw error
  }

  return projectId
}

function validateOptionalClientId(clientId) {
  if (clientId === undefined) {
    return undefined
  }

  const parsedClientId = Number(clientId)

  if (!Number.isInteger(parsedClientId) || parsedClientId <= 0) {
    const error = new Error('Invalid client id')
    error.name = 'Validation Error'
    error.statusCode = 400
    throw error
  }

  return parsedClientId
}

function throwValidationError(zodError) {
  const error = new Error('Invalid project payload')
  error.name = 'Validation Error'
  error.statusCode = 400
  error.details = zodError.flatten()
  throw error
}

module.exports = {
  validateProjectPayload,
  validateProjectUpdatePayload,
  validateProjectId,
  validateOptionalClientId,
}
