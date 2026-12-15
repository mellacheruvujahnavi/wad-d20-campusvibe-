// F2 · Posts · /api/posts
// Week 4: arrays in memory, and ?userId=u1 says who is asking. Week 5: req.user. Week 7: MongoDB.
const express = require("express");
const posts = require("../data/posts");
const { nextPostIdFromArray } = require("../utils/ids");
const notBuilt = require("./notBuilt");

const router = express.Router();

// F2, Week 4 · step 1: POST /api/posts?userId=u1  body { "text": "…" }
//   1 to 280 characters (else 400). New post:
//   { _id: nextPostIdFromArray(posts), authorId, text, hypedBy: [], hypeCount: 0, hidden: false,
//     createdAt: new Date().toISOString() }   -> s41. Reply 201.
router.post("/", notBuilt("F2", "POST /api/posts"));

// F2, Week 4 · step 2: DELETE /api/posts/:id -> remove it (404 if missing).
//   Week 5: only your own post (403 "You can delete only your own posts").
router.delete("/:id", notBuilt("F2", "DELETE /api/posts/:id"));

// F2, Week 4 · step 3: POST /api/posts/:id/hype?userId=u1
//   Add the user's id to hypedBy ONLY if it isn't there; hypeCount = hypedBy.length.
//   Reply { hypeCount }. Sending it twice -> still 7 for s25.
router.post("/:id/hype", notBuilt("F2", "POST /api/posts/:id/hype"));

// F2, Week 7: DELETE /api/posts/:id/hype (unhype) with the supplied unhypePost().

// Squad of 2 only (Student 2), Week 5: PUT /api/posts/:id/hide for the moderator only
//   (demoAuth, requireModerator): hidden = true; everyone else gets 403.

module.exports = router;
