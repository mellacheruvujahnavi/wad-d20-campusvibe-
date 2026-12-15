// F3 · Feed · Week 11 · requireAuth and requireRole (supplied outline)
// Real login checks. Replaces demoAuth on every route except signup, login and /api/health.
const jwt = require("jsonwebtoken"); // Week 11: npm install jsonwebtoken

// Reads "Authorization: Bearer <token>", checks it, sets req.user = { _id, role, handle }, else 401.
function requireAuth(req, res, next) {
  // TODO (code shape in weekly-tasks/week-11-authentication/README.md)
  next();
}

// requireRole("MODERATOR") -> 403 for anyone else.
function requireRole(role) {
  return function (req, res, next) {
    // TODO: req.user.role !== role -> res.status(403).json({ message: "Moderators only" })
    next();
  };
}

module.exports = { requireAuth, requireRole };
