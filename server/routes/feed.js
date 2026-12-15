// F3 · Feed · /api/feed, /api/trending and reporting (mounted at /api)
// Week 4: arrays in memory, and ?userId=u1 says who is asking. Week 5: req.user. Week 7: MongoDB.
const express = require("express");
const users = require("../data/users");
const posts = require("../data/posts");
const follows = require("../data/follows");
const reports = require("../data/reports");
const { withAuthor } = require("../utils/users");
const { topHyped } = require("../utils/lists");
const notBuilt = require("./notBuilt");

const router = express.Router();

// F3, Week 4 · step 1: GET /api/feed?userId=u1
//   Posts by the user and the people they follow, newest first, not hidden.
//   Send each with its author: posts.map((post) => withAuthor(post, users)). Meera: 14 posts.
//   Week 10: ?page=1 -> { posts, page, totalPages } with 10 per page.
router.get("/feed", notBuilt("F3", "GET /api/feed"));

// F3, Week 4 · step 2: GET /api/trending -> topHyped(posts, 10) with their authors. s21 first.
//   (Squad of 2: optional.)
router.get("/trending", notBuilt("F3", "GET /api/trending"));

// F3, Week 4 · step 3: POST /api/posts/:id/report?userId=u3
//   Once per person per post: the same reporter again -> 409 { message: "You already reported this" }.
//   New report: { _id: "r3", postId, reporterId, status: "OPEN", createdAt }. Reply 201. (Squad of 2: optional.)
router.post("/posts/:id/report", notBuilt("F3", "POST /api/posts/:id/report"));

module.exports = router;
