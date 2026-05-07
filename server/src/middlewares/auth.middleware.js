const jwt = require('jsonwebtoken')

function getJwtSecret() {
  return process.env.JWT_SECRET || 'dev_super_secret_change_me'
}

function unauthorized(res, message = 'Authentication required') {
  return res.status(401).json({
    error: 'Unauthorized',
    message,
  })
}

function authMiddleware(req, res, next) {
  const authorization = req.get('Authorization')

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return unauthorized(res, 'Missing bearer token')
  }

  const token = authorization.slice('Bearer '.length).trim()

  if (!token) {
    return unauthorized(res, 'Missing bearer token')
  }

  try {
    const payload = jwt.verify(token, getJwtSecret())
    const userId = Number(payload.sub)

    if (!Number.isInteger(userId) || userId <= 0) {
      return unauthorized(res, 'Invalid token')
    }

    req.userId = userId
    return next()
  } catch (_error) {
    return unauthorized(res, 'Invalid token')
  }
}

module.exports = { authMiddleware }
