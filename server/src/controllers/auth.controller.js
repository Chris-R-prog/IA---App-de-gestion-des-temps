const { validateAuthPayload } = require('../validators/auth.validator')
const { registerUser, loginUser, getCurrentUser } = require('../services/auth.service')

async function register(req, res, next) {
  try {
    const payload = validateAuthPayload(req.body)
    const result = await registerUser(payload)

    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

async function login(req, res, next) {
  try {
    const payload = validateAuthPayload(req.body)
    const result = await loginUser(payload)

    res.status(200).json(result)
  } catch (error) {
    next(error)
  }
}

async function me(req, res, next) {
  try {
    const user = await getCurrentUser(req.userId)

    res.status(200).json({ user })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  register,
  login,
  me,
}
