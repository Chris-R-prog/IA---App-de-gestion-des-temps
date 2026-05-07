const { z } = require('zod')

const authSchema = z.object({
  email: z.string().trim().email().max(255).transform((email) => email.toLowerCase()),
  password: z.string().min(8).max(128),
})

function validateAuthPayload(payload) {
  const result = authSchema.safeParse(payload)

  if (!result.success) {
    const error = new Error('Invalid email or password format')
    error.name = 'Validation Error'
    error.statusCode = 400
    error.details = result.error.flatten()
    throw error
  }

  return result.data
}

module.exports = { authSchema, validateAuthPayload }
