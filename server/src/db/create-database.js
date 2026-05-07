const dotenv = require('dotenv')
const path = require('path')
const mysql = require('mysql2/promise')

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true })

const dbHost = process.env.DB_HOST || '127.0.0.1'
const dbPort = Number(process.env.DB_PORT || 3306)
const dbUser = process.env.DB_USER || 'root'
const dbPassword = process.env.DB_PASSWORD || ''
const dbName = process.env.DB_NAME || 'time_tracker'

async function createDatabase() {
  const connection = await mysql.createConnection({
    host: dbHost,
    port: dbPort,
    user: dbUser,
    password: dbPassword,
  })

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${dbName.replace(/`/g, '``')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  )

  await connection.end()
  console.log(`Database '${dbName}' is ready.`)
}

createDatabase().catch((error) => {
  console.error(error)
  process.exit(1)
})
