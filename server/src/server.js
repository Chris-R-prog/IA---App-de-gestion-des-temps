const { app } = require('./app')

const PORT = Number(process.env.PORT) || 3001

app.listen(PORT, () => {
  // Keep startup log explicit for local development.
  console.log(`Time Tracker API listening on http://localhost:${PORT}`)
})
