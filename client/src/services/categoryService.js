import { api } from './api'

async function listCategories() {
  const result = await api.get('/categories')

  return result.categories.map((category) => ({
    id: category.id,
    label: category.name,
    color: category.color,
    isSystem: category.isSystem,
  }))
}

export const categoryService = {
  listCategories,
}
