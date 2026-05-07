const dotenv = require('dotenv')
const path = require('path')
const express = require('express')
const cors = require('cors')

const healthRoutes = require('./routes/health.routes')
const authRoutes = require('./routes/auth.routes')
const clientsRoutes = require('./routes/clients.routes')
const projectsRoutes = require('./routes/projects.routes')
const categoriesRoutes = require('./routes/categories.routes')
const sessionsRoutes = require('./routes/sessions.routes')
const { notFoundMiddleware } = require('./middlewares/notFound.middleware')
const { errorMiddleware } = require('./middlewares/error.middleware')

dotenv.config({ path: path.resolve(__dirname, '../.env'), quiet: true })

const app = express()

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
)

app.use(express.json())

app.use('/api', healthRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/clients', clientsRoutes)
app.use('/api/projects', projectsRoutes)
app.use('/api/categories', categoriesRoutes)
app.use('/api/sessions', sessionsRoutes)

app.use(notFoundMiddleware)
app.use(errorMiddleware)

module.exports = { app }
