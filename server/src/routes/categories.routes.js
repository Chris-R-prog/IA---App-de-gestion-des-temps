const express = require('express')

const categoriesController = require('../controllers/categories.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

const router = express.Router()

router.use(authMiddleware)

router.get('/', categoriesController.list)

module.exports = router
