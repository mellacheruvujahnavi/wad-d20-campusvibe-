// CampusVibe · supplied helper for the Week 11 seed. You don't need to change this file.
// The sample users have no passwords. This adds a bcrypt hash to each one before seeding:
//   laptop:  everyone gets Campus@123
//   online:  students get DEMO_PASSWORD and the moderator gets MODERATOR_PASSWORD,
//            both set on the host and shared only with your team and faculty.
const bcrypt = require("bcrypt");

const LAPTOP_PASSWORD = "Campus@123";

async function withDemoPasswords(users) {
  const online = process.env.NODE_ENV === "production";
  if (online && (!process.env.DEMO_PASSWORD || !process.env.MODERATOR_PASSWORD)) {
    throw new Error("Set DEMO_PASSWORD and MODERATOR_PASSWORD before seeding an online database");
  }
  const result = [];
  for (const user of users) {
    let password = LAPTOP_PASSWORD;
    if (online && user.role === "MODERATOR") {
      password = process.env.MODERATOR_PASSWORD;
    } else if (online) {
      password = process.env.DEMO_PASSWORD;
    }
    const passwordHash = await bcrypt.hash(password, 10);
    result.push({ ...user, passwordHash: passwordHash });
  }
  return result;
}

module.exports = { withDemoPasswords };
// In seed.js (Week 11):  await User.insertMany(await withDemoPasswords(users));
