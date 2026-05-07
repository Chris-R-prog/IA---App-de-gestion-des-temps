const { db, pool } = require('./index')
const { categories } = require('./schema')

const systemCategories = [
  { name: 'Development', color: '#6366f1', isSystem: true },
  { name: 'Web / Research', color: '#0ea5e9', isSystem: true },
  { name: 'Communication', color: '#8b5cf6', isSystem: true },
  { name: 'Inactivity', color: '#f59e0b', isSystem: true },
  { name: 'Other', color: '#14b8a6', isSystem: true },
]

async function seedCategories() {
  await db.insert(categories).values(systemCategories).onDuplicateKeyUpdate({
    set: { isSystem: true },
  })

  console.log('System categories seeded.')
}

seedCategories()
  .catch((error) => {
    console.error('Seed failed:', error)
    process.exitCode = 1
  })
  .finally(async () => {
    await pool.end()
  })
