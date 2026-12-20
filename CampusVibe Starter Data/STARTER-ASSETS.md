# CampusVibe · starter files

**Where this comes from.** This zip lives in `wad-course/capstones/CampusVibe/CampusVibe-Starter-Data.zip`,
next to `CampusVibe-Student-Handbook.pdf`. Run `git pull` in wad-course to get updates, then copy only the
files your week needs into your team repository (made from the common `wad-capstone-template`).
Nothing in this zip is a finished app: it is sample data, styles and small helpers.

## In this zip now

| Week | Copy to | What it is |
|---|---|---|
| 1 | `web/css/style.css` | CampusVibe colours (indigo and navy), cards, avatars, the hype transition. The styling is yours to change. |
| 2 | `web/js/data.js` | `USERS`, `POSTS`, `FOLLOWS` as plain JavaScript, plus `findUser(id)` and `isFollowing(a, b)` |
| 2–3 | `web/js/helpers.js` | `getList`, `saveList` (localStorage), `personCard`, `postCard`, `topHyped` |
| 2–3 | `web/js/me.js` | `var ME = "u1";`: every page pretends you are Meera until Week 9 |
| 3 | `web/data/users.json`, `posts.json`, `follows.json` | the same data as JSON, for `fetch` |
| 4–7 | `server/data/users.json`, `posts.json`, `follows.json`, `reports.json`, `interests.json` | arrays for Weeks 4–5; seed data from Week 6 |
| 4 | `server/utils/users.js` | `publicUser`, `withAuthor`; from Week 11 also `isValidHandle`, `nextUserId` |
| 4 | `server/utils/lists.js` | `topHyped(posts, 10)` for Trending while data is in arrays |
| 4, 7 | `server/utils/ids.js` | `nextPostIdFromArray(posts)` and `nextPostId(Post)`: the next id, s41 |
| 6 | `server/models/Follow.js`, `Report.js` | finished models to read: each has a two-field unique index |
| 7 | `server/utils/hype.js` | `hypePost` and `unhypePost`: once-only hype in one database step |
| 8–10 | `client/public/data/users.json`, `posts.json`, `follows.json`, `reports.json` | React sample data (`reports.json` from Week 9) |
| 11, 13 | `server/utils/demoPasswords.js` | `withDemoPasswords(users)`: adds a bcrypt hash to each sample user for the seed |

**Privacy.** Only `server/data/users.json` contains emails, because login needs them. The browser copies
(`web/` and `client/`) have no emails, and `publicUser` keeps them out of every API reply.

**Passwords.** No file contains a password. On a laptop the seed gives every sample user `Campus@123`.
Online (`NODE_ENV=production`) students get `DEMO_PASSWORD` and the moderator gets `MODERATOR_PASSWORD`,
both set on the host and shared only with the team and faculty. No shared default password is ever
used online, and the README lists no passwords.

**Resets.** `npm run seed` deletes everything and reloads this sample data. Use it only on your laptop and
on the sample Atlas database your faculty creates for your team.

## Checked numbers (all from this data)
10 people (9 students, 1 moderator) · 40 posts · 22 follows · 119 hypes · 2 open reports (s37, s40) ·
12 interests · Meera (u1): 2 posts, 2 followers, 4 following; her Following feed has 14 posts = 2 pages
of 10 · Meera hasn't hyped anything yet, so her first hype on s25 makes 🔥 6 → 7 · Meera doesn't follow
Farhan (u4), so he is the follow test · Discover search “ra” → Rahul, Ananya · 🏸 Badminton: 4 people,
3 besides Meera · Trending: s21 (🔥 7), s25, s05, s03, s01, s08, s04, s02, s24, s14 · next post s41,
next user u11 · longest post 144 characters.

## Coming later through wad-course (weekly starter files)

| Week | Files |
|---|---|
| 1 | a Bootstrap navbar to copy |
| 4 | `server.js` with `GET /api/health` (public), route files with every endpoint stubbed (method, address, Swagger entry), the worked `GET /api/users`, Swagger at `/api/docs` |
| 6 | `db.js`, `.env.example`, `seed.js` with one gap per collection, `scripts/try-template.js` |
| 8 | the Vite + Bootstrap React app for `client/` |
| 10 | `client/src/api.js` (one small function per endpoint), the `Pager` component |
| 11 | `AuthContext`, Login and Signup form layouts (no logic), an outline of `middleware/auth.js` |
| 13 | `.github/workflows/ci.yml` with one health test (CI), `vercel.json`. Vercel and Render redeploy on every push to `main` (CD). Deployment is a faculty-guided session. |

Classroom examples (wad-course) and exercises (wad-labs): a public API with `fetch` (Week 3) and real
HTTP Basic Authentication (Week 5).

**Team of two (T26).** Use the same files. Trending (`lists.js`, `topHyped`) and `Report.js` are optional
for T26; the moderator's hide route is required.
