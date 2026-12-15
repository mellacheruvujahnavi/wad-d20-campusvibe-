// Week 11 · /api/auth
// F1 · Profiles writes POST /login. F2 · Posts writes POST /signup.
// Switch it on in server.js: app.use("/api/auth", require("./routes/auth"));
// Needs: npm install bcrypt jsonwebtoken, and JWT_SECRET in .env
const express = require("express");
const notBuilt = require("./notBuilt");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const User = require("../models/User");
// const { isValidHandle, nextUserId, publicUser } = require("../utils/users");

const router = express.Router();

// F2 · POST /api/auth/signup  body { name, email, handle, password, branch, year }
//  name 3+ characters · branch · year 1 to 4 · a valid handle (isValidHandle) · email and handle not used (else 409)
//  password 8+ characters with a letter and a number (else 400)
//  passwordHash = await bcrypt.hash(password, 10); _id = await nextUserId(User) -> "u11"
//  role "STUDENT", bio "", interests [], avatar "🙂", colour "sky"
//  reply 201 with { handle, role } (NEVER email or passwordHash)
router.post("/signup", notBuilt("F2", "POST /api/auth/signup"));

// F1 · POST /api/auth/login  body { email, password }
//  find the user by email · bcrypt.compare(password, user.passwordHash)
//  wrong email OR wrong password -> the same 401 "Email or password is incorrect"
//  token = jwt.sign({ _id, role, handle }, process.env.JWT_SECRET, { expiresIn: "8h" })
//  reply { token, handle, role }  (full code on handbook page 34)
router.post("/login", notBuilt("F1", "POST /api/auth/login"));

module.exports = router;
