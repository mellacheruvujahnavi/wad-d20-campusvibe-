// CampusVibe · supplied try-template (Week 6). Copy it to try-users.js, try-posts.js or try-follows.js.
// It shows the four basic database steps: create, find, update, delete.
// It uses the supplied Follow model, so it works right away: node scripts/try-template.js
require("dotenv").config();
const { connectDB, disconnectDB } = require("../db");
const Follow = require("../models/Follow"); // change to your model

async function main() {
  await connectDB();

  // 1. Create: Farhan (u4) follows Sneha (u7)
  const created = await Follow.create({ followerId: "u4", followingId: "u7" });
  console.log("1. Created:", created.followerId, "follows", created.followingId);

  // 2. Find
  const found = await Follow.findOne({ followerId: "u4", followingId: "u7" });
  console.log("2. Found:", found._id.toString());

  // 3. Update (runValidators makes Mongoose check your schema rules on updates too)
  const updated = await Follow.findByIdAndUpdate(found._id, { followingId: "u8" }, { new: true, runValidators: true });
  console.log("3. Updated: now follows", updated.followingId);

  // 4. Delete
  await Follow.findByIdAndDelete(found._id);
  console.log("4. Deleted. Still there?", (await Follow.findById(found._id)) !== null);

  await disconnectDB();
}

main().catch(async (error) => {
  console.error("Failed:", error.message);
  await disconnectDB();
});
