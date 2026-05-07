const express = require('express')

const sessionsController = require('../controllers/sessions.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

const router = express.Router()

router.use(authMiddleware)

router.post('/', sessionsController.create)
router.get('/', sessionsController.list)
router.get('/:id', sessionsController.getById)

module.exports = router
