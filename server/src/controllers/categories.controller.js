const categoriesService = require('../services/categories.service')

async function list(req, res, next) {
  try {
    const categories = await categoriesService.listCategories()

    res.status(200).json({ categories })
  } catch (error) {
    next(error)
  }
}

module.exports = { list }
