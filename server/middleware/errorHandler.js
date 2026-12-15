// F2 · Posts · Week 5 · errorHandler
// Any unexpected error becomes a JSON reply instead of an HTML error page.
// Express knows this is an error handler because it has FOUR parameters.
// Switch it on LAST in server.js, after every route.

function errorHandler(err, req, res, next) {
  console.error(err);
  // TODO: res.status(500).json({ message: "Something went wrong on the server" });
  next(err);
}

module.exports = errorHandler;
