// CampusVibe · supplied in Week 6. You don't need to change this file.
// Connects to the database named in MONGODB_URI (from your .env file).
const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is missing. Copy .env.example to .env first.");
  }
  await mongoose.connect(uri);
  console.log("Connected to MongoDB: " + mongoose.connection.name);
}

async function disconnectDB() {
  await mongoose.disconnect();
}

module.exports = { connectDB, disconnectDB };
