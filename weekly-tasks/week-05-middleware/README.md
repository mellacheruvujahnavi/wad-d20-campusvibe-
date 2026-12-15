# Week 5 · An API that checks every request

**This week:** middleware so the API refuses bad data, knows who is asking, logs every request and always replies with a clear message.
**Topics:** validation · error handling · logging · authentication middleware · 400 401 403 404 409
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 21–22)

> Middleware is like the checks at an airport: ID, then security, then boarding pass. Each one either stops you or says "next".

**Squad of 2:** Student 1: validateProfile, follow, unfollow. Student 2: validatePost, errorHandler, and the moderator **hide route** below. Together: demoAuth and the logger. The reports routes are optional.

---

## 1 · Together first

Write `server/middleware/demoAuth.js` together:

```js
const users = require("../data/users");

function demoAuth(req, res, next) {
  const user = users.find((u) => u._id === req.get("x-user-id"));
  if (!user) {
    return res.status(401).json({ message: "Please tell us who you are" });
  }
  req.user = user;
  next();
}

function requireModerator(req, res, next) {
  if (req.user.role !== "MODERATOR") {
    return res.status(403).json({ message: "Moderators only" });
  }
  next();
}
```

1. Put `demoAuth` on **every route except** `/api/health`: `router.get("/feed", demoAuth, …)`. In Postman, add the header `x-user-id: u1` (Meera), `u3` (Ananya) or `u9` (the moderator). `?userId=` is gone: use `req.user._id` instead.
2. This only **simulates** login: anyone can type an id. Real HTTP Basic Authentication is the classroom exercise this week; real login comes to CampusVibe in Week 11.

---

## 2 · Your part

### F1 · Profiles → `middleware/validateProfile.js` · `routes/users.js`

1. Protect `PUT /api/users/:handle`: only your own profile (**403** "You can edit only your own profile"). `validateProfile`: bio up to 120 characters, up to 3 interests from `server/data/interests.json` (**400**).
2. Add `POST` and `DELETE /api/users/:handle/follow`, using `req.user`. Following yourself → **400** "You can't follow yourself".
3. Following twice changes nothing: check first, reply **200** either way.

```js
const already = follows.some((f) => f.followerId === req.user._id && f.followingId === target._id);
if (!already) {
  follows.push({ followerId: req.user._id, followingId: target._id });
}
res.json({ following: true });
```

### F2 · Posts → `middleware/validatePost.js` · `middleware/errorHandler.js`

1. `validatePost`: text must be a string (400), then 1 to 280 characters after trimming (400):

```js
function validatePost(req, res, next) {
  const text = req.body.text;
  if (typeof text !== "string") {
    return res.status(400).json({ message: "Post text must be text" });
  }
  const trimmed = text.trim();
  if (trimmed.length < 1) {
    return res.status(400).json({ message: "Write something first" });
  }
  if (trimmed.length > 280) {
    return res.status(400).json({ message: "Posts are 280 characters at most" });
  }
  req.body.text = trimmed;
  next();
}

// on every route: who are you? → is the data valid? → do it
router.post("/", demoAuth, validatePost, createPost);
```

2. The author comes from `req.user._id`, **never** the body. Deleting someone else's post → **403** "You can delete only your own posts".
3. `errorHandler`: any unexpected error becomes a JSON reply with status 500. Switch it on **last** in `server.js`.

### F3 · Feed → `middleware/logger.js` · `routes/reports.js`

1. `logger` runs **first** in `server.js` (uncomment its line) and prints the time, method and address of every request: `10:15:02  GET  /api/feed`.
2. The feed and report use `req.user` instead of `?userId`.
3. Add, for the moderator only (`demoAuth, requireModerator`): *(Squad of 2: optional.)*
   - `GET /api/reports` → the OPEN reports
   - `PUT /api/reports/:id` with `{ "action": "HIDE" }` (hide the post; its open reports become `HIDDEN`) or `{ "action": "KEEP" }` (the report becomes `KEPT`)

### Squad of 2 only → `routes/posts.js` (Student 2)

`PUT /api/posts/:id/hide` with `demoAuth, requireModerator`: sets `hidden: true`. Meera → **403**, the moderator → **200**. This is your squad's role-protected action.

---

## 3 · Supplied for you

Nothing new: these are short functions you write yourselves. The commented lines in `server.js` show where the logger (first) and errorHandler (last) go.

---

## 4 · Done when

Start from: a restarted server; send `x-user-id` u1 (Meera), u3 (Ananya) or u9 (moderator).

- [ ] No header → **401**
- [ ] Squad of 3: Meera (u1) opening `/api/reports` → **403** · Squad of 2: Meera hiding s40 → **403**, the moderator → **200**
- [ ] Text 123 (a number) → **400**; 281 characters → **400**; Meera editing Ananya's profile → **403**
- [ ] Meera following herself → **400**; following Rahul twice → still 4 following
- [ ] Meera deleting Rahul's s25 → **403**; one log line per request; a crash returns JSON

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 5`. Start from: a restarted server. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is the difference between 400, 401, 403 and 409? Give a CampusVibe example of each.
2. Why is demoAuth not real security, and why must the author come from `req.user`?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W5 F2: validatePost and owner check` · [ ] one line in `docs/milestones.md` · [ ] screenshot of a 403 in Postman, e.g. `w05-f2-403.png`

Finished early? Log how many milliseconds each request took. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
