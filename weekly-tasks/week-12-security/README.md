# Week 12 · A security check-up

**This week:** test CampusVibe's defences before it goes online, fix what fails, and keep a screenshot of each proof.
**Topics:** bcrypt · CORS · validation and sanitization · XSS · CSRF · injection · secrets
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 35–36)

> Think of hostel security: bag checks at the gate (validation), a guest list the warden follows (CORS, enforced by the browser), and never leaving the key under the doormat (secrets in `.env`).

**Squad of 2:** Student 1: the injection and privacy proofs. Student 2: the XSS and password proofs. Together: CORS and secrets (and check the hide route returns 403 for Meera).

---

## 1 · Together first

1. Check that `.env` is in `.gitignore` and that `.env.example` lists **names only**.
2. Run `git grep JWT_SECRET`: it should find only the name, never a real value.
3. Check `.env` was never committed: `git ls-files server/.env` must print nothing.

---

## 2 · Your part

Each proof gets a screenshot in `docs/screenshots/`, named `w12-…` (six in all).

### F1 · Profiles → `routes/auth.js` (login) · `routes/users.js`

1. Check that every field has the right type, and trim text:

```js
if (typeof req.body.email !== "string") {
  return res.status(400).json({ message: "Email must be text" });
}
const email = req.body.email.trim().toLowerCase();
```

2. **Injection proof:** logging in with `{ "$ne": "" }` as the email is refused (**400**). → `w12-injection.png`
3. **Privacy proof:** no reply from `/api/users`, profiles, the feed or Trending contains an `email` or a `passwordHash` (only your own login knows your email). → `w12-privacy.png`

### F2 · Posts → `routes/auth.js` (signup) · `PostCard.jsx`

1. Check the replies: signup sends `handle` and `role`; login sends the token, handle and role. Never `passwordHash`.
2. **Passwords proof:** Compass shows only `$2b$10$…`; signup refuses "12345". → `w12-passwords.png`
3. **XSS proof:** a post `<img src=x onerror=alert(1)>` shows as plain text. React's `{post.text}` does that for you; never use `dangerouslySetInnerHTML`. → `w12-xss.png`

### F3 · Feed → `server.js` (CORS) · `middleware/auth.js`

1. Set CORS to `CLIENT_ORIGIN` only (your React app): `app.use(cors({ origin: process.env.CLIENT_ORIGIN }));`
2. **CORS proof:** a page on port 5500 (Live Server, any page with `fetch("http://localhost:5000/api/health")`) gets a CORS error in the browser console; your app on 5173 still works. → `w12-cors.png`
3. **Secrets and CSRF proof:** every moderator route returns **403** for Meera; `git grep JWT_SECRET` finds only the name; explain why a token in a header (not a cookie) avoids CSRF. → `w12-secrets.png`

CORS is enforced by the **browser**. Postman isn't a browser, so CORS doesn't stop it: that's why the API still needs login and role checks. SQL injection is the same idea for SQL databases; the `$ne` proof above is its MongoDB version.

---

## 3 · Supplied for you

Nothing new.

---

## 4 · Done when

Start from: `npm run seed`; the API on port 5000 and React on 5173.

- [ ] Each of the six proofs has a screenshot in `docs/screenshots/`
- [ ] No reply contains an email (except your own login) or a `passwordHash`
- [ ] The port-5500 page shows a CORS error; your app on 5173 works
- [ ] No secret is in the repository

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 12`. Start from: `npm run seed`, then the server running.

## 5 · Viva

1. What is XSS, and why is a site where anyone can post a favourite target?
2. Why is "never send emails" a privacy rule, and where in your code is it enforced?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W12 F1: type checks on login` · [ ] one line in `docs/milestones.md` · [ ] the six `w12-…` screenshots
- [ ] **Install Docker Desktop before next week** (docker.com). Week 13 needs it on every laptop.

Finished early? Limit posts to 10 per minute per person. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
