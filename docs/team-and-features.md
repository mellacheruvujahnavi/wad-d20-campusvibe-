# Our team and features

Fill this in during Week 1. Commit it. Don't change owners later.

**Section:** ____  **Squad ID:** ____  **Repo name:** `wad-____-campusvibe`

## Squad of 3 (leave the Squad of 2 table empty)

| Feature | Owner (name, roll number) | Week 1 page |
| --- | --- | --- |
| F1 · Profiles | | `web/discover.html` |
| F2 · Posts | | `web/new-post.html` |
| F3 · Feed | | `web/feed.html` |
| Home page (`web/index.html`) | everyone, together | |

The lead owns a feature too, and also creates the repo and keeps `docs/milestones.md` up to date.

## Squad of 2 (A-26, B-26, T26 and D-02: leave the Squad of 3 table empty)

Same app, slightly smaller scope (handbook page 11, and slide 35 of the Capstone Squads deck):

| Member | Name, roll number | Owns | Week 1 pages |
| --- | --- | --- | --- |
| Student 1 (lead) | | Profiles & Connections: profiles, interests, Discover, follow, login (the **F1** steps) | `discover.html` |
| Student 2 | | Posts & Feed: new posts, delete, 🔥 hype, the Following feed, signup (the **F2** steps and the Following part of **F3**) | `new-post.html`, `feed.html` |
| Both | | Home, joining the parts, roles, security, deployment | `index.html` |

- **Optional for a squad of 2:** the 🔥 Trending tab, reporting and the vibe-check queue. Build them only if you finish early.
- **Still required:** one role-protected action: the moderator can hide any post with `PUT /api/posts/:id/hide`, and everyone else gets 403. Hidden posts disappear from feeds and profiles.
- When this table is filled, `node tools/check.js` skips the optional checks and adds the hide-route checks for you.

## What each feature means, week by week

Squad of 2: Student 1 does the F1 column. Student 2 does the F2 column and the **Following** part of F3. Everything else in the F3 column (Trending, reports, the vibe check) is optional, except the moderator's hide action. Each week's guide has a **Squad of 2** line, and its **Done when** list marks the "Squad of 3 only" items.

| Week | F1 · Profiles | F2 · Posts | F3 · Feed |
| --- | --- | --- | --- |
| 1 | Discover page | New post page | Feed page |
| 2 | search, follow | 280 counter, 🔥 hype, a transition | tabs, Trending, report modal |
| 3 | load people | load posts | load the feed |
| 4 | profiles (GET, PUT) | posts (POST, DELETE), hype | feed, Trending, report |
| 5 | profile checks, follow | post checks, owner check, errors | logging, moderator routes |
| 6 | User model | Post model | seed follows and reports |
| 7 | profiles, follow once | supplied hypePost, delete own | feed query, hide |
| 8 | PersonCard, DiscoverPage | PostCard, Composer | FeedPage, tabs |
| 9 | profile route /u/:handle | MeContext | moderator nested routes |
| 10 | profiles, follow, edit | post, hype, delete | pages, Trending, vibe check |
| 11 | login | signup + hashing | route protection |
| 12 | injection, privacy | XSS, password safety | CORS, secrets |
| 13 | Docker | Vercel | Render, logs |
