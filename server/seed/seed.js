// CampusVibe seed script · supplied outline (Week 6). Run with: npm run seed
// It EMPTIES each collection and loads the sample data again.
// Use it only on your laptop and the sample Atlas database your faculty creates. Never on real data.
require("dotenv").config();
const { connectDB, disconnectDB } = require("../db");
const { checkSeedSettings } = require("../utils/demoPasswords");
// Week 11: const { withDemoPasswords } = require("../utils/demoPasswords");

const users = require("../data/users.json");
const posts = require("../data/posts.json");
const follows = require("../data/follows.json");
const reports = require("../data/reports.json");

async function seed() {
  // 1. Check the settings BEFORE touching the database. If anything is wrong, stop here:
  //    nothing has been deleted. (Supplied: don't move or remove this line.)
  const where = checkSeedSettings();
  console.log("Seeding: " + where);

  // 2. Week 11: prepare the users with password hashes, also before deleting anything.
  //    Uncomment this line in Week 11 (it needs npm install bcrypt):
  // const usersToSave = await withDemoPasswords(users);

  // 3. Only now connect, empty each collection and load the sample data.
  await connectDB();
  const counts = [];

  // ---- GAP 1 · F1 · users ----
  // const User = require("../models/User");
  // await User.deleteMany({});
  // await User.insertMany(users);
  //   Week 11: replace the line above with
  //   await User.insertMany(usersToSave);
  // counts.push("Users " + (await User.countDocuments()));

  // ---- GAP 2 · F2 · posts ----
  // const Post = require("../models/Post");
  // await Post.deleteMany({});
  // await Post.insertMany(posts);
  // counts.push("Posts " + (await Post.countDocuments()));

  // ---- GAP 3 · F3 · follows (the Follow model is supplied) ----
  // const Follow = require("../models/Follow");
  // await Follow.deleteMany({});
  // await Follow.insertMany(follows);
  // counts.push("Follows " + (await Follow.countDocuments()));

  // ---- GAP 4 · F3 · reports (the Report model is supplied) ----
  // const Report = require("../models/Report");
  // await Report.deleteMany({});
  // await Report.insertMany(reports);
  // counts.push("Reports " + (await Report.countDocuments()));

  console.log(counts.join(" · ")); // Users 10 · Posts 40 · Follows 22 · Reports 2
  await disconnectDB();
}

seed().catch((error) => {
  console.error("Seed failed: " + error.message);
  process.exit(1);
});
