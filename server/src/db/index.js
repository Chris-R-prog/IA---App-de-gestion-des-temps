const dotenv = require('dotenv')
const path = require('path')
const mysql = require('mysql2/promise')
const { drizzle } = require('drizzle-orm/mysql2')
const schema = require('./schema')

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true })

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'time_tracker',
  waitForConnections: true,
  connectionLimit: 10,
})

const db = drizzle(pool, { schema, mode: 'default' })

module.exports = { db, pool, schema }
