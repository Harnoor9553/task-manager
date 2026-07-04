// Catches any request that didn't match a defined route.
// Must be mounted AFTER all other routes, but BEFORE the global error handler.
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

module.exports = notFound;