# CampusVibe · WAD Capstone

**The campus social network.** 14 weeks · one app · each of you owns one feature, from HTML all the way to a live full-stack MERN app.

> Meera joins the 2nd year through lateral entry. She knows nobody in her section, and the class WhatsApp group is 300 messages a day of noise. On CampusVibe she picks the handle @meera.codes, a 🐼 avatar and three interests. She taps 🏸 Badminton, finds three people who play, follows them, and her feed comes alive. She posts "Anyone up for a DSA study group on Saturday? 📚", and by evening it tops Trending. When a spam post shows up, she reports it; the moderator does a vibe check and hides it for everyone.

---

## Start here (Week 1, squad lead does steps 1–3)

1. Click **Use this template → Create a new repository**.
2. Name it **exactly** as on your squad card, e.g. `wad-a26-campusvibe`. Choose **Private**.
3. **Settings → Collaborators** → invite your teammates and `bhapra` (faculty).
4. Everyone: clone the repo and open the folder in VS Code. Install the extensions VS Code suggests (Live Server and others).
5. Fill in [docs/team-and-features.md](docs/team-and-features.md) together. Commit and push.
6. Open [Week 1](weekly-tasks/week-01-responsive-website/README.md) and start.

Need help with Git? Use the **WAD GitHub Lab Guide** in the `wad-course` repo (`start-here/`).

---

## Where to look, week by week

You don't need to understand the whole repo now. Each stage uses one part of it:

| Weeks | Folder | You learn |
| --- | --- | --- |
| 1–3 | `web/` | HTML, CSS, Bootstrap, JavaScript |
| 4–7 | `server/` | Express, REST APIs, MongoDB |
| 8–9 | `client/` | React, routing, state |
| 10–12 | `client/` + `server/` | Connecting them, login, security |
| 13–14 | the whole repo | Going live, demo day |

In Week 1, ignore `server/`, `client/`, `.github/` and `tools/`.

---

## Who builds what

Each of you owns **one feature for all 14 weeks**: its page, its JavaScript, its API, its database model and its React screens.

| Feature | At the fest | What it does | Week 1 page |
| --- | --- | --- | --- |
| **F1 · Profiles** | the registration desk | @handles, interests, Discover, following people, editing your profile; logging in | `web/discover.html` |
| **F2 · Posts** | the open mic | Writing and deleting posts, 🔥 hype, the post card used everywhere; signing up | `web/new-post.html` |
| **F3 · Feed** | the big screen | Following and Trending, pages of posts, reports and the moderator's vibe check | `web/feed.html` |

The lead owns a feature too, and also creates the repo and keeps `docs/milestones.md` up to date.

**A squad of 2?** Student 1 owns Profiles & Connections, Student 2 owns Posts & the Following feed. Trending, reporting and the vibe check are optional; one moderator-only action (hiding a post) is still required. Each week's guide has a **Squad of 2** line, and [docs/team-and-features.md](docs/team-and-features.md) has the table to fill in (handbook page 11).

**The four rules of the network:**

1. A profile has a unique @handle (3 to 15 lowercase letters, numbers or dots), a branch, a year, up to 3 interests and an emoji avatar. **Email is never shown to anyone.**
2. A post is 1 to 280 characters of plain text. You delete only your own posts.
3. Once only, and the server checks: you can't follow yourself, following twice changes nothing, and one 🔥 per person per post. Counts come from the server.
4. Any student can report a post once. The moderator then hides it or keeps it. A hidden post disappears from every feed, profile and Trending.

---

## The 14 weeks

| Week | You build | Where you work | Handbook pages |
| --- | --- | --- | --- |
| 1 | [Four responsive pages](weekly-tasks/week-01-responsive-website/README.md) | `web/` | 12–14 |
| 2 | [Pages that respond: search, follow, 🔥, 280](weekly-tasks/week-02-javascript/README.md) | `web/` | 15–16 |
| 3 | [Data loaded with fetch](weekly-tasks/week-03-es6-fetch/README.md) | `web/` | 17–18 |
| 4 | [My first API](weekly-tasks/week-04-rest-api/README.md) | `server/` | 19–20 |
| 5 | [An API that checks every request](weekly-tasks/week-05-middleware/README.md) | `server/` | 21–22 |
| 6 | [A real database](weekly-tasks/week-06-mongodb/README.md) | `server/` | 23–24 |
| 7 | [API meets database](weekly-tasks/week-07-backend-integration/README.md) | `server/` | 25–26 |
| 8 | [Hello, React](weekly-tasks/week-08-react/README.md) | `client/` | 27–28 |
| 9 | [Profiles, addresses and "who am I?"](weekly-tasks/week-09-routing-state/README.md) | `client/` | 29–30 |
| 10 | [React meets your API](weekly-tasks/week-10-fullstack-integration/README.md) | both | 31–32 |
| 11 | [Real accounts: signup and login](weekly-tasks/week-11-authentication/README.md) | both | 33–34 |
| 12 | [A security check-up](weekly-tasks/week-12-security/README.md) | both | 35–36 |
| 13 | [Going live](weekly-tasks/week-13-deployment/README.md) | online | 37–38 |
| 14 | [Demo day](weekly-tasks/week-14-showcase/README.md) | live app | 39 |

**Checkpoints:** end of Week 3, Week 7, Week 10 and Week 13. Your faculty checks the app running live.

### Every week has

- **What to build**, split into F1, F2, F3, with small code samples
- **Pictures** of the finished screens (`screens/`)
- **Done when**: the exact numbers to check
- **Check your work**: one command that tests your part and says what to fix
- **Viva**: the two questions you'll be asked

---

## Check your work

Every week's README ends with a **Done when** list. Weeks 1–3: check it in the browser. From Week 4 (when you install Node.js), one command does it for you:

```
node tools/check.js 4        # the week number, 0 to 14
```

```
CampusVibe · Week 4 · My first API
  ✓ [F1] Meera's profile: 2 posts · 2 followers · 4 following, no email
  ✗ [F2] Sending the same hype again → still 7
      → got 8: add the id only if it isn't in hypedBy
```

Green ✓ is done. Red ✗ says what it expected and what it got. Each line shows whose part it is. A squad of 2 sees "optional for a squad of 2" next to the steps it may skip.

Run the check for **this** week. An older week's check can show ✗ later on, because your code has moved on (for example, Week 3 replaces Week 2's `data.js`).

The check can't tell whether you understand your code, or whether the app works in every browser. That is what the live demo and your viva are for. A pass is a good sign, not your grade.

---

## What is in this repo

```
web/            Weeks 1–3   HTML, CSS, Bootstrap, JavaScript (open with Live Server)
server/         Weeks 4–13  Express API + MongoDB         → server/README.md
client/         Weeks 8–13  React app (Vite)              → client/README.md
weekly-tasks/   one folder per week: README + screens/
tools/check.js  the self-check for every week
docs/           team-and-features.md · milestones.md · TROUBLESHOOTING.md · screenshots/
postman/        Week 4 onwards: export your Postman collection here
.github/        CI: GitHub checks every push (the green ✓ on GitHub)
CampusVibe Student Handbook.pdf   the full story with pictures
```

Every file you will write is already there, with your feature's name at the top and `TODO` steps inside. You fill them in; you don't hunt for where things go.

The sample data is 10 people, 40 posts, 22 follows and 2 reports, all made up (`.test` emails). Each part of the app reads its own copy, and each copy has **only what that part needs**:

| Folder | What it has | What it leaves out, on purpose |
| --- | --- | --- |
| `server/data/` | users (**with** emails, for login), posts, follows, reports, interests | passwords: the seed adds hashes from Week 11 |
| `web/data/`, `web/js/data.js` | users, posts, follows | emails, reports |
| `client/public/data/` | users, posts, follows, reports (from Week 9) | emails |

People, posts and follows are the same in every copy, so the "Done when" numbers match everywhere. Don't edit them.

**Privacy rule:** an email or a password hash never reaches a browser. No file in `web/` or `client/` has them, and every API reply sends people through the supplied `publicUser()`. Even your own email is only typed in at login: no reply sends it back. The self-check tests this from Week 4 and again in Week 12.

`CampusVibe Starter Data.zip` is a clean copy of that data and the helpers. Use it only if you need to restore a file. Its contents are already in the folders above, so never unzip it over your work.

**The handbook and this README:** the handbook says `wad-capstone-template`, `wad-tNN-social`, and to copy starter files from `wad-course`. Those are old names and steps. Use the names in this README: the CampusVibe template, and your repo `wad-<squad>-campusvibe` (e.g. `wad-a26-campusvibe`). The starter files for every week are **already in this repo**: you never copy them in.

---

## Every lab session

```
git pull                      # start: get your teammates' work
... build your part ...
git add .
git commit -m "W4 F2: POST /api/posts creates a post"
git push                      # end: share your work
```

Then add one line to [docs/milestones.md](docs/milestones.md).

## Rules

- Work **only in your own feature's files**. Shared files (`index.html`, `App.jsx`, `server.js`): pull first, change little, push soon.
- Never commit `.env`, passwords or real student data. All sample data is made up.
- **Do** commit `package-lock.json` (in `server/` and `client/`). npm makes it; going live in Week 13 needs it.
- **The server decides.** Never trust the browser for counts, owners or roles.
- **Privacy first.** No reply ever contains another person's email or a password hash.
- `Campus@123` is the demo password **on your laptop only**. Online, the sample accounts get their own secret passwords (Week 13).
- Stuck? Look up your error in [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md). Still stuck after 15 minutes? Ask your squad, then your faculty.

## What you need on your laptop

| Tool | From | Week |
| --- | --- | --- |
| VS Code + Live Server | code.visualstudio.com | 1 |
| Git | git-scm.com | 1 |
| Node.js 22 LTS | nodejs.org | 4 (optional earlier, for the self-check) |
| Postman | postman.com | 4 |
| MongoDB Community Server + Compass | mongodb.com | 6 |
| Docker Desktop (on Windows it turns on WSL 2) | docker.com | 13 (required: install it in Week 12) |
