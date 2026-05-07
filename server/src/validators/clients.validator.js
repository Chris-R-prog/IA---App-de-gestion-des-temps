const { z } = require('zod')

const clientSchema = z.object({
  name: z.string().trim().min(2).max(150),
  hourlyRate: z
    .preprocess((value) => {
      if (value === '' || value === null || value === undefined) {
        return undefined
      }

      return Number(value)
    }, z.number().min(0).optional()),
})

const updateClientSchema = clientSchema.partial().refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field is required',
})

function validateClientPayload(payload) {
  const result = clientSchema.safeParse(payload)

  if (!result.success) {
    throwValidationError(result.error)
  }

  return result.data
}

function validateClientUpdatePayload(payload) {
  const result = updateClientSchema.safeParse(payload)

  if (!result.success) {
    throwValidationError(result.error)
  }

  return result.data
}

function validateClientId(id) {
  const clientId = Number(id)

  if (!Number.isInteger(clientId) || clientId <= 0) {
    const error = new Error('Invalid client id')
    error.name = 'Validation Error'
    error.statusCode = 400
    throw error
  }

  return clientId
}

function throwValidationError(zodError) {
  const error = new Error('Invalid client payload')
  error.name = 'Validation Error'
  error.statusCode = 400
  error.details = zodError.flatten()
  throw error
}

module.exports = {
  validateClientPayload,
  validateClientUpdatePayload,
  validateClientId,
}
