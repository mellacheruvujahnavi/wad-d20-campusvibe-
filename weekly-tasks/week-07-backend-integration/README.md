# Week 7 · API meets database

**This week:** switch your routes from arrays to MongoDB, so every follow, post, hype and report is still there after a restart.
**Topics:** Express + MongoDB · persistence · queries · updates
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 25–26)

> Until now the waiter wrote orders on a napkin that was thrown away every night. Now he writes them in the register.

**Squad of 2:** Student 1: profiles and follows in MongoDB. Student 2: the supplied hypePost, the feed query, and the **hide route** in MongoDB. Together: remove the arrays. Trending and the reports routes are optional.

---

## 1 · Together first

1. In `server.js`, uncomment the `connectDB` line. Run `npm run seed`, then `npm run dev`.
2. `demoAuth` now finds the user with `User.findById(req.get("x-user-id"))` (make it `async`).
3. Every route becomes `async`, and passes errors on with `try { … } catch (error) { next(error); }`, so errorHandler replies.
4. When all of you have switched, the routes no longer `require("../data/…")`. `npm run seed` resets the data, on your laptop only.

```js
// Weeks 4–5: an array                        // Week 7: MongoDB
const post = posts.find(                       const post = await Post.findById(
  (p) => p._id === req.params.id                 req.params.id
);                                             );
```

---

## 2 · Your part

### F1 · Profiles → `server/routes/users.js`

1. Profiles with `User.findOne({ handle })`, then `publicUser()`; the counts with `countDocuments`:

```js
const [postCount, followers, following] = await Promise.all([
  Post.countDocuments({ authorId: user._id, hidden: false }),
  Follow.countDocuments({ followingId: user._id }),
  Follow.countDocuments({ followerId: user._id })
]);
```

2. A profile shows only that person's **visible** posts (`hidden: false`). `GET /api/users` uses `User.find()` and `publicUser()`: still no email.
3. Follow with `Follow.create` (a duplicate fails on the unique index: catch it and reply 200, nothing changes); unfollow with `Follow.deleteOne`.

### F2 · Posts → `server/routes/posts.js`

1. Create with `Post.create` and the supplied `await nextPostId(Post)` (s41).
2. Hype with the supplied `hypePost(postId, userId)`; add `DELETE /api/posts/:id/hype` with `unhypePost`. Both are once-only, in one database step. Reply `{ hypeCount }`; 404 if the result is `null`.
3. Delete only your own post (403 otherwise); its reports go too: `Report.deleteMany({ postId })`.
4. *Squad of 2:* `PUT /api/posts/:id/hide` now uses `Post.findByIdAndUpdate(id, { hidden: true })`.

### F3 · Feed → `server/routes/feed.js` · `routes/reports.js`

1. The Following feed, in two steps:

```js
router.get("/feed", demoAuth, async (req, res, next) => {
  try {
    const myId = req.user._id;
    // 1. Who do I follow?
    const follows = await Follow.find({ followerId: myId });
    const authorIds = [myId];
    for (const follow of follows) {
      authorIds.push(follow.followingId);
    }
    // 2. Their visible posts, newest first
    const posts = await Post.find({ authorId: { $in: authorIds }, hidden: false })
      .sort({ createdAt: -1 });
    const users = await User.find({ _id: { $in: authorIds } });
    res.json(posts.map((post) => withAuthor(post.toObject(), users)));
  } catch (error) {
    next(error);
  }
});
```

2. Trending: visible posts, `.sort({ hypeCount: -1 }).limit(10)`, with authors. *(Squad of 2: optional.)*
3. Report: `Report.create` (a duplicate fails on the unique index → 409). Hide: the post's `hidden` becomes true, and every open report on it becomes `HIDDEN`; Keep: the report becomes `KEPT`. *(Squad of 2: optional.)*

---

## 3 · Supplied for you

`nextPostId()`, `hypePost()` and `unhypePost()` in `utils/`, `withAuthor()` and `publicUser()`, and `npm run seed` to reset the data on your laptop.

---

## 4 · Done when

Start from: `npm run seed`, then test in the order listed.

- [ ] A post you created survives a restart
- [ ] Meera hyping s25 → 🔥 7; sending it again → still 7; unhype → 6, after a restart too
- [ ] Following Rahul twice → still 4; no profile reply has an email
- [ ] The moderator hides s40: it is gone from feeds and @free.deals4u's profile (squad of 3 through its report, squad of 2 through the hide route)

**Squad of 3 only** (optional for a squad of 2):

- [ ] Trending starts with s21; hidden s40 is gone from Trending; its report shows Hidden

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 7`. Start from: `npm run seed`, then the server running. Run the seed again before each new try (the check adds a post and hides s40).

## 5 · Viva

1. What does `hypePost` do if Meera has already hyped the post?
2. Walk through the two steps of the feed query.

## 6 · Before you leave

- [ ] Commit and push, e.g. `W7 F3: feed query from MongoDB` · [ ] one line in `docs/milestones.md` · [ ] screenshot, e.g. `w07-f2-hype-after-restart.png`

Finished early? Show the 3 people with the most followers. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
