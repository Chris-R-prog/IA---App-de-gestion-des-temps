function errorMiddleware(err, _req, res, _next) {
  const statusCode = err.statusCode || 500

  res.status(statusCode).json({
    error: statusCode === 500 ? 'Internal Server Error' : err.name || 'Error',
    message: err.message || 'Something went wrong',
  })
}

module.exports = { errorMiddleware }
