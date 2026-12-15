// CampusVibe · supplied helper for the Week 11 seed. You don't need to change this file.
// The sample users have no passwords. This adds a bcrypt hash to each one before seeding:
//   laptop:  everyone gets Campus@123
//   online:  students get DEMO_PASSWORD and the moderator gets MODERATOR_PASSWORD,
//            both set on the host and shared only with your team and faculty.
//            Both must be 10+ characters and must NOT be Campus@123.

const LAPTOP_PASSWORD = "Campus@123";

function onlinePassword(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error("Set DEMO_PASSWORD and MODERATOR_PASSWORD before seeding an online database");
  }
  if (value === LAPTOP_PASSWORD || value.length < 10) {
    throw new Error(name + " must be 10+ characters and not the laptop password");
  }
  return value;
}

// Week 6 onwards: seed.js calls this FIRST, before it connects or deletes anything.
// It stops the seed (and changes nothing) when the settings are unsafe.
function checkSeedSettings() {
  const uri = process.env.MONGODB_URI || "";
  const online = process.env.NODE_ENV === "production";
  const onLaptop = uri.includes("127.0.0.1") || uri.includes("localhost");
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Copy .env.example to .env first.");
  }
  if (!online && !onLaptop) {
    throw new Error("MONGODB_URI is not your laptop's MongoDB. For the class online database, follow Week 13 (NODE_ENV=production and the two passwords).");
  }
  if (online) {
    onlinePassword("DEMO_PASSWORD");
    onlinePassword("MODERATOR_PASSWORD");
  }
  return online ? "ONLINE (class database, secret passwords)" : "LAPTOP (your own MongoDB)";
}

async function withDemoPasswords(users) {
  const bcrypt = require("bcrypt"); // Week 11: npm install bcrypt (loaded here, so Week 6 seeding works without it)
  const online = process.env.NODE_ENV === "production";
  const result = [];
  for (const user of users) {
    let password = LAPTOP_PASSWORD;
    if (online && user.role === "MODERATOR") {
      password = onlinePassword("MODERATOR_PASSWORD");
    } else if (online) {
      password = onlinePassword("DEMO_PASSWORD");
    }
    const passwordHash = await bcrypt.hash(password, 10);
    result.push({ ...user, passwordHash: passwordHash });
  }
  return result;
}

module.exports = { withDemoPasswords, checkSeedSettings };
// In seed.js (Week 11): const usersToSave = await withDemoPasswords(users);  (before anything is deleted)
