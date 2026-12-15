// F3 · Feed · Week 5 · the moderator's vibe check (mounted at /api/reports)
// Both routes: demoAuth, requireModerator (everyone else -> 403 "Moderators only").
// (Squad of 2: optional. Pairs build PUT /api/posts/:id/hide instead, in routes/posts.js.)
const express = require("express");

const router = express.Router();

// F3, Week 5: GET /api/reports -> the OPEN reports, each with its post. 2 at the start (s37, s40).

// F3, Week 5: PUT /api/reports/:id   body { "action": "HIDE" } or { "action": "KEEP" }
//   HIDE: the post's hidden becomes true, and every OPEN report on it becomes HIDDEN.
//   KEEP: those reports become KEPT. Reply with the report.

module.exports = router;
