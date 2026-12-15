// F3 · Feed · Week 5 · logger
// Prints one line for every request:   10:15:21  DELETE /api/posts/s25
// Switch it on FIRST in server.js.

function logger(req, res, next) {
  // TODO: const time = new Date().toLocaleTimeString("en-GB");
  // TODO: console.log(time + "  " + req.method + "  " + req.originalUrl);
  next();
}

module.exports = logger;
