const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const { eq } = require('drizzle-orm')

const { db, schema } = require('../db')

const { users } = schema
const PASSWORD_SALT_ROUNDS = 12

function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev_super_secret_change_me'
}

function getJwtExpiresIn() {
  return process.env.JWT_EXPIRES_IN || '7d'
}

function toPublicUser(user) {
  if (!user) {
    return null
  }

  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
  }
}

function createToken(userId) {
  return jwt.sign({ sub: String(userId) }, getJwtSecret(), {
    expiresIn: getJwtExpiresIn(),
  })
}

function createHttpError(statusCode, message, name = 'Error') {
  const error = new Error(message)
  error.name = name
  error.statusCode = statusCode
  return error
}

async function findUserByEmail(email) {
  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1)
  return user || null
}

async function findPublicUserById(userId) {
  const [user] = await db
    .select({
      id: users.id,
      email: users.email,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(eq(users.id, userId))
    .limit(1)

  return user || null
}

async function registerUser({ email, password }) {
  const existingUser = await findUserByEmail(email)

  if (existingUser) {
    throw createHttpError(409, 'Email is already used', 'Conflict')
  }

  const passwordHash = await bcrypt.hash(password, PASSWORD_SALT_ROUNDS)

  await db.insert(users).values({
    email,
    passwordHash,
  })

  const user = await findUserByEmail(email)
  const publicUser = toPublicUser(user)

  return {
    user: publicUser,
    token: createToken(publicUser.id),
  }
}

async function loginUser({ email, password }) {
  const user = await findUserByEmail(email)

  if (!user) {
    throw createHttpError(401, 'Invalid email or password', 'Unauthorized')
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash)

  if (!isPasswordValid) {
    throw createHttpError(401, 'Invalid email or password', 'Unauthorized')
  }

  const publicUser = toPublicUser(user)

  return {
    user: publicUser,
    token: createToken(publicUser.id),
  }
}

async function getCurrentUser(userId) {
  const user = await findPublicUserById(userId)

  if (!user) {
    throw createHttpError(404, 'User not found', 'Not Found')
  }

  return user
}

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
}
