const { db, schema } = require('../db')

const { categories } = schema

const categoryOrder = [
  'Développement',
  'Development',
  'Web / Recherche',
  'Web / Research',
  'Communication',
  'Inactivité',
  'Inactivity',
  'Autre',
  'Other',
]

function toPublicCategory(category) {
  return {
    id: category.id,
    name: category.name,
    color: category.color,
    isSystem: Boolean(category.isSystem),
  }
}

function getCategoryRank(category) {
  const index = categoryOrder.indexOf(category.name)
  return index === -1 ? categoryOrder.length : index
}

async function listCategories() {
  const rows = await db
    .select({
      id: categories.id,
      name: categories.name,
      color: categories.color,
      isSystem: categories.isSystem,
    })
    .from(categories)

  return rows
    .map(toPublicCategory)
    .sort((left, right) => {
      const rankDiff = getCategoryRank(left) - getCategoryRank(right)

      if (rankDiff !== 0) {
        return rankDiff
      }

      return left.name.localeCompare(right.name)
    })
}

module.exports = { listCategories }
