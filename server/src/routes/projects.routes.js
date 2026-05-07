const express = require('express')

const projectsController = require('../controllers/projects.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

const router = express.Router()

router.use(authMiddleware)

router.get('/', projectsController.list)
router.post('/', projectsController.create)
router.get('/:id', projectsController.getById)
router.put('/:id', projectsController.update)
router.delete('/:id', projectsController.remove)

module.exports = router
