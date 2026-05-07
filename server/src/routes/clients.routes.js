const express = require('express')

const clientsController = require('../controllers/clients.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

const router = express.Router()

router.use(authMiddleware)

router.get('/', clientsController.list)
router.post('/', clientsController.create)
router.get('/:id', clientsController.getById)
router.put('/:id', clientsController.update)
router.delete('/:id', clientsController.remove)

module.exports = router
