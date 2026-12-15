// F1 · Profiles · Week 6 · the User model
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  _id: { type: String } // "u1"
  // TODO: name (required)
  // TODO: handle (required, unique: true) and email (required, unique: true, lowercase: true)
  // TODO: role (enum ["STUDENT", "MODERATOR"], default "STUDENT")
  // TODO: branch, year (Number, 1 to 4), bio (maxlength 120), interests [String], avatar, colour
  // Week 11 (F2): passwordHash (String)
});

module.exports = mongoose.model("User", userSchema);
