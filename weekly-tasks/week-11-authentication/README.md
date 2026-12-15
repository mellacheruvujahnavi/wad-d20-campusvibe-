# Week 11 · Real accounts

**This week:** replace "Viewing as" with real signup and login: hashed passwords, JWT tokens and role checks.
**Topics:** signup · login · bcrypt · JWT · protected routes · roles
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 33–34)

> A JWT is like your college ID card. You get it after proving who you are. It shows your name and role, it's checked at every door, and nobody can change it without the signature breaking.

**Squad of 2:** Student 1: login. Student 2: signup. Together: requireAuth, requireRole and ProtectedRoute.

---

## 1 · Together first

1. In `server/`: `npm install bcrypt jsonwebtoken`
2. In `server/.env`, set `JWT_SECRET` to a long random text you make up. Never share it, never commit it.
3. In `server.js`, uncomment the `/api/auth` line. Only **signup, login and `/api/health`** are public: every other route needs a token.
4. In `client/main.jsx`, wrap the app in the supplied `<AuthProvider>`. It remembers the logged-in user and makes `api.js` send `Authorization: Bearer <token>`.
5. Seed again with passwords. In `seed/seed.js`, uncomment the two lines marked **Week 11** (the `withDemoPasswords` import, and `usersToSave` near the top), and in GAP 1 use `insertMany(usersToSave)`. The passwords are prepared **before** anything is deleted. On your laptop every sample user gets `Campus@123`.
6. When login works: delete `demoAuth`, `x-user-id`, `setUserId` and the **"Viewing as"** picker. The Navbar shows `@handle` from `useAuth()` and a Log out button.

---

## 2 · Your part

### F1 · Profiles → `routes/auth.js` (login) · `pages/LoginPage.jsx`

1. `POST /api/auth/login`: find the user by email, `bcrypt.compare`, then `jwt.sign` a token with `_id`, `role` and `handle` (8 hours):

```js
router.post("/login", async (req, res) => {
  const email = String(req.body.email).trim().toLowerCase();
  const password = String(req.body.password);
  const user = await User.findOne({ email: email });
  if (user === null) {
    return res.status(401).json({ message: "Email or password is incorrect" });
  }
  const matches = await bcrypt.compare(password, user.passwordHash);
  if (matches === false) {
    return res.status(401).json({ message: "Email or password is incorrect" });
  }
  const token = jwt.sign(
    { _id: user._id, role: user.role, handle: user.handle },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );
  res.json({ token: token, handle: user.handle, role: user.role });
});
```

2. Wrong email or wrong password: the **same** 401 message.
3. `LoginPage` (layout supplied): call `login(email, password)` from `api.js` (import it as `loginRequest` so it doesn't clash with `useAuth`'s `login`), give the reply to `useAuth().login(reply)`, then go to the Feed. On error, show the server's message.

### F2 · Posts → `routes/auth.js` (signup) · `models/User.js` · `pages/SignupPage.jsx`

1. Add a `passwordHash` field (String) to the User schema.
2. `POST /api/auth/signup` checks: name 3+ characters; branch; year 1 to 4 (400); a valid handle (the supplied `isValidHandle`, else 400); a free email **and** a free handle (409); a password of 8+ characters with a letter and a number (400).
3. Save `await bcrypt.hash(password, 10)`. New students get the next id from `await nextUserId(User)` (**u11**), role STUDENT, an empty bio, no interests, and 🙂 on sky. Reply **201** with `{ handle, role }`: never the email or `passwordHash`.
4. `SignupPage` (layout supplied) calls `signup({ … })` from `api.js`, then sends them to Login.

### F3 · Feed → `middleware/auth.js` · `components/ProtectedRoute.jsx`

1. `requireAuth`: verify the Bearer token and set `req.user` to its `{ _id, role, handle }`, else **401**:

```js
function requireAuth(req, res, next) {
  const header = req.get("Authorization") || "";
  const token = header.replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Please log in" });
  }
}
```

   `requireRole("MODERATOR")`: else **403** "Moderators only".
2. Replace `demoAuth` with `requireAuth` on every route, and `requireModerator` with `requireRole("MODERATOR")`. The token carries the same `_id`, so your routes don't change.
3. `ProtectedRoute` sends visitors to Login (`<Navigate to="/login" />`) and students away from `/mod` ("Moderators only. You are logged in as @…").

---

## 3 · Supplied for you

`AuthContext`, the Login and Signup form layouts (no logic), `isValidHandle()`, `nextUserId()`, `withDemoPasswords()`, and an outline of `middleware/auth.js`.

---

## 4 · Done when

Start from: `npm run seed` (sample users get hashed passwords).

- [ ] Sign up as Kavya (`kavya@campusvibe.test`, handle `kavya.k`, `Kavya@2026`), then log in and post
- [ ] The same email or handle again → **409**; Kavya's `passwordHash` in Compass starts `$2b$10$`
- [ ] A visitor opening `/feed` is sent to Login; Meera can't open `/mod`
- [ ] Postman: no token → **401**; Meera's token on `/api/reports` → **403** (squad of 2: on `PUT /api/posts/s37/hide`)

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 11`. Start from: `npm run seed`, then the server running. Run the seed again before each new try (the check signs up Kavya).

## 5 · Viva

1. What is the difference between authentication and authorization?
2. Why store a hash instead of the password, and why one error message for both mistakes?

## 6 · Before you leave

- [ ] Commit and push (never `.env`), e.g. `W11 F1: login with JWT` · [ ] one line in `docs/milestones.md` · [ ] screenshot, e.g. `w11-f3-403.png`

Finished early? Show "Hi, @meera.codes 👋" in the navbar. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
