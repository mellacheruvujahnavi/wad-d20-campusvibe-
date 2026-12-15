# Week 4 · My first API

**This week:** the CampusVibe server: an Express API for profiles, posts, hypes and feeds, tested in Postman and documented in Swagger.
**Topics:** Node.js · Express · GET POST PUT DELETE · status codes · Postman · Swagger
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 19–20)

> An API is a restaurant's menu: the list of things you may ask for. Express is the waiter. GET asks for something, POST adds something new, PUT changes it, DELETE removes it.

**Squad of 2:** Student 1: GET and PUT a profile. Student 2: POST and DELETE a post, 🔥 hype, and `GET /api/feed`. Together: Postman and Swagger. Trending and report are optional.

---

## 1 · Together first

Install Node.js 22 LTS (nodejs.org) if you haven't. Then, in a terminal at the repo folder:

```
cd server
npm install
npm run dev
```

1. Browser: http://localhost:5000/api/health → `{"status":"ok"}`
2. Browser: http://localhost:5000/api/users → 10 people, and **no email** anywhere (the worked example)
3. Browser: http://localhost:5000/api/docs → the Swagger page with all **9 endpoints** already listed
4. Postman: make a collection called `CampusVibe <your name>` and save `GET /api/health` in it.

Every endpoint is **stubbed**: it replies **501** "F2: not built yet — POST /api/posts" until its owner writes it. Data lives in arrays in `server/data/` this week; a restart resets them. MongoDB fixes that in Week 7.

Until Week 5, say who is asking with **`?userId=u1`** at the end of the address (u1 is Meera).

---

## 2 · Your part

### F1 · Profiles → `server/routes/users.js`

1. `GET /api/users` is done for you. It sends people through the supplied `publicUser()`: **never the email**. Read it.
2. Write `GET /api/users/:handle`: the profile plus three counts; **404** if unknown. Count only posts that aren't hidden.

```js
router.get("/users/:handle", (req, res) => {
  const user = users.find((u) => u.handle === req.params.handle);
  if (!user) {
    return res.status(404).json({ message: "No one with that handle" });
  }
  res.json({
    ...publicUser(user),
    posts: posts.filter((p) => p.authorId === user._id && !p.hidden).length,
    followers: follows.filter((f) => f.followingId === user._id).length,
    following: follows.filter((f) => f.followerId === user._id).length
  });
});
```

3. Write `PUT /api/users/:handle`: change the bio, reply with `publicUser(user)`. Checks come in Week 5.

### F2 · Posts → `server/routes/posts.js`

1. `POST /api/posts?userId=u1`: text of 1 to 280 characters; the supplied `nextPostIdFromArray(posts)` gives **s41**; reply **201** with the new post (`hypedBy: []`, `hypeCount: 0`, `hidden: false`, `createdAt` now).
2. `DELETE /api/posts/:id` removes a post.
3. `POST /api/posts/:id/hype?userId=u1`: add the user's id to `hypedBy` **only if it isn't there**, set `hypeCount` to `hypedBy.length`, reply `{ hypeCount }`.

Postman · POST http://localhost:5000/api/posts?userId=u1 · Body → raw → JSON:

```json
{ "text": "Anyone up for a DSA study group on Saturday? 📚" }
```

Expected reply **201**: `_id: "s41"`, `authorId: "u1"`, `hypedBy: []`, `hidden: false`.

### F3 · Feed → `server/routes/feed.js`

1. `GET /api/feed?userId=u1`: posts by the user and the people they follow, newest first, not hidden. Send each with its author: the supplied `withAuthor(post, users)`. Meera: **14 posts**.
2. `GET /api/trending`: the supplied `topHyped(posts, 10)` gives the 10 most-hyped visible posts; send them with their authors. s21 first. *(Squad of 2: optional.)*
3. `POST /api/posts/:id/report?userId=u3`: once per person per post: **201** the first time, **409** the second. New reports start as `status: "OPEN"`. *(Squad of 2: optional.)*

---

## 3 · Supplied for you

`server.js`, the data arrays, the stubbed route files (each endpoint replies 501 until you write it), the worked `GET /api/users`, `publicUser()`, `withAuthor()`, `topHyped()`, `nextPostIdFromArray()`, and the Swagger page at `/api/docs`.

---

## 4 · Done when

Restart the server first (arrays reset). Test in this order.

- [ ] 10 users; `/api/users/meera.codes` shows 2 posts · 2 followers · 4 following, and no email
- [ ] PUT Meera's bio, then GET shows it; Meera's feed has 14 posts
- [ ] The sample post returns **201** as s41; sending Meera's hype on s25 twice → 🔥 7 both times
- [ ] Swagger shows 9 endpoints; each of you exports a Postman collection into `postman/`

**Squad of 3 only** (optional for a squad of 2):

- [ ] Trending starts with s21 (🔥 7); Ananya (u3) reporting s37 again → **409**

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 4
```

Start from: a restarted server (cd server, npm run dev). Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. Which HTTP method does each of your endpoints use, and why?
2. Why does sending the same hype twice leave 🔥 at 7, and why does the server do the counting?

## 6 · Before you leave

- [ ] Commit and push, **including `server/package-lock.json`** (npm made it; commit it, never delete it) · [ ] one line in `docs/milestones.md` · [ ] screenshot of Postman, e.g. `w04-f2-201.png`

Finished early? Add `?interest=BADMINTON` to the people list. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
