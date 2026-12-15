# Week 10 · React meets your API

**This week:** connect React to your API: real profiles, real posts, real hypes and the vibe check, with loading states, pages and filters.
**Topics:** API calls · CRUD · loading and errors · pagination · filtering · CORS
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 31–32)

> Until now every phone saw its own pretend copy. Now the data is shared: Meera hypes a post, and when Ananya refreshes her feed she sees the new count.

**Squad of 2:** Student 1: Discover, profiles, follow, edit. Student 2: post, 🔥, feed pages of 10, and a **Hide** button only the moderator sees (it calls `hidePost`). Together: cors and api.js. Trending, report and the vibe-check page are optional.

---

## 1 · Together first

1. In `server/`: `npm install cors`, then uncomment the two cors lines in `server.js`. `CLIENT_ORIGIN=http://localhost:5173` is in `.env`. Now the browser lets React (port 5173) read replies from the API (port 5000).
2. In `MeContext.jsx`, tell `api.js` who is asking: `useEffect(() => setUserId(me), [me]);` (import `setUserId` from `../api.js`).
3. Run the server and React in **two terminals**: `npm run dev` in `server/`, `npm run dev` in `client/`.
4. Read `client/src/api.js`: one small function per endpoint. If the server replies 400, 403 or 409, the function throws an Error with the server's own message: show it.

```jsx
import { getFeed } from "../api.js";
useEffect(() => {
  setLoading(true);
  getFeed(page)
    .then((reply) => { setPosts(reply.posts); setTotalPages(reply.totalPages); })
    .catch((error) => setError(error.message))
    .finally(() => setLoading(false));
}, [page]);
```

Every page now has three states: a spinner, the data, or an error with **Try again**.

---

## 2 · Your part

### F1 · Profiles → `DiscoverPage` · `ProfilePage` · `SettingsPage` · `routes/users.js`

1. Discover and profiles from the API (`getUsers`, `getProfile`); the interest filter calls `?interest=BADMINTON` (add it to `GET /api/users` if you haven't).
2. Follow and unfollow buttons call the API (`follow`, `unfollow`) and update the counts.
3. `/settings`: edit bio, interests, avatar and colour. Add `PUT /api/me` to the server (same checks as Week 5, for `req.user`); `updateMe(changes)` calls it.

### F2 · Posts → `Composer` · `PostCard` · `NewPostPage`

1. Post calls `createPost(text)`; on 400, show the server's message and keep the text.
2. Tapping 🔥 sends `hype(post._id)`; tapping again sends `unhype(post._id)`. Show the `hypeCount` the server returns.
3. Delete on your own posts, after a `window.confirm`.

### F3 · Feed → `FeedPage` · `ReportsPage` · `routes/feed.js`

1. Following from `GET /api/feed?page=1`, 10 per page, with the supplied `Pager`. On the server: with `?page`, reply `{ posts, page, totalPages }`; without it, the plain list as before.

```js
const all = /* the feed query from Week 7 */;
if (req.query.page) {
  const page = Number(req.query.page);
  return res.json({ posts: all.slice((page - 1) * 10, page * 10), page, totalPages: Math.ceil(all.length / 10) });
}
res.json(all);
```

2. Trending from `getTrending()`; ⚑ Report calls `report(postId)`; a second report shows "You already reported this". *(Squad of 2: optional.)*
3. The vibe-check page: Hide or Keep (`decideReport(id, "HIDE")`), then reload the list. *(Squad of 2: optional; use the Hide button above.)*

---

## 3 · Supplied for you

`client/src/api.js` (one small function per endpoint) and the `Pager` component.

---

## 4 · Done when

Start from: `npm run seed`, Viewing as Meera unless it says otherwise.

- [ ] After a fresh seed: Meera's feed shows "Page 1 of 2"; 🏸 Badminton shows 3 people
- [ ] Meera posts "Anyone up for a DSA study group on Saturday? 📚" → s41 at the top
- [ ] Hype s25 → 🔥 7, still 7 after a refresh; Ananya sees 7 when she refreshes
- [ ] Squad of 3: as Moderator, hide s40 in the vibe check → the queue shows 1 · Squad of 2: as Moderator, Hide on s40 → it disappears from the feed
- [ ] Server off → Try again, not a blank page

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 10`. Start from: `npm run seed`, then the server running.

## 5 · Viva

1. What happens between tapping 🔥 and seeing the new count?
2. Who decides that a page has 10 posts: React or the server?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W10 F3: feed pages from the API` · [ ] one line in `docs/milestones.md` · [ ] screenshot, e.g. `w10-f3-page-1-of-2.png`

Finished early? A "New posts" button that reloads the feed. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
