const path = require('path')

require('dotenv').config({ path: path.resolve(__dirname, '.env'), quiet: true })

const dbHost = process.env.DB_HOST || '127.0.0.1'
const dbPort = process.env.DB_PORT || '3306'
const dbUser = process.env.DB_USER || 'root'
const dbPassword = process.env.DB_PASSWORD || ''
const dbName = process.env.DB_NAME || 'time_tracker'

const auth = dbPassword
  ? `${encodeURIComponent(dbUser)}:${encodeURIComponent(dbPassword)}`
  : encodeURIComponent(dbUser)

module.exports = {
  schema: './src/db/schema.js',
  out: './drizzle',
  dialect: 'mysql',
  dbCredentials: {
    url: `mysql://${auth}@${dbHost}:${dbPort}/${dbName}`,
  },
}
