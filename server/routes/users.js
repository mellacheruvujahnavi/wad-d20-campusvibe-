// F1 · Profiles · /api/users (mounted at /api)
// Week 4: arrays in memory, and ?userId=u1 says who is asking. Week 5: req.user. Week 7: MongoDB.
const express = require("express");
const users = require("../data/users");
const posts = require("../data/posts");
const follows = require("../data/follows");
const { publicUser } = require("../utils/users");
const notBuilt = require("./notBuilt");

const router = express.Router();

// ---- Worked example (supplied) ----
// GET /api/users -> all 10 people, public fields only (never email).
router.get("/users", (req, res) => {
  const result = users.map((user) => publicUser(user));
  // Finished early? ?interest=BADMINTON
  res.json(result);
});

// F1, Week 4 · step 2: GET /api/users/:handle -> the profile, plus counts:
//   { ...publicUser(user), posts: 2, followers: 2, following: 4 }   (Meera)
//   Count only posts that aren't hidden. Unknown handle -> 404 { message: "No one with that handle" }
router.get("/users/:handle", notBuilt("F1", "GET /api/users/:handle"));

// F1, Week 4 · step 3: PUT /api/users/:handle -> change the bio, reply with publicUser(user).
//   Week 5: only your own profile (403); bio up to 120 characters, up to 3 interests from the list (400).
router.put("/users/:handle", notBuilt("F1", "PUT /api/users/:handle"));

// F1, Week 5: POST and DELETE /api/users/:handle/follow (who follows = req.user).
//   Following yourself -> 400 "You can't follow yourself". Following twice changes nothing (200).

// F1, Week 10: PUT /api/me -> edit your own bio, interests, avatar and colour.

module.exports = router;
