// Together · Week 5 · demoAuth and requireModerator
// Pretends someone is logged in, using the x-user-id header. NOT real security.
// Week 7: find the user with User.findById instead of the array.
// Week 11: deleted. middleware/auth.js (requireAuth) replaces it.
const users = require("../data/users");

// Who is asking? Sets req.user, or replies 401.
function demoAuth(req, res, next) {
  // TODO: const user = users.find((u) => u._id === req.get("x-user-id"));
  // TODO: no user -> res.status(401).json({ message: "Please tell us who you are" })
  // TODO: req.user = user; next();
  next();
}

// Only the moderator may continue, else 403.
function requireModerator(req, res, next) {
  // TODO: req.user.role !== "MODERATOR" -> res.status(403).json({ message: "Moderators only" })
  next();
}

module.exports = { demoAuth, requireModerator };
