# Week 14 · Demo day

**This week:** show the complete app live in 7 minutes, then explain your own feature in the viva.
**Pictures:** [demo day](screens/demo-day.png) (handbook page 39)

---

## The 7-minute demo: everyone speaks

Both squad sizes get the same 7 minutes, and each student is marked on **their own feature**: what it does live, and how it works through every layer (page → React → API → database → security → online). Optional steps a squad of 2 skipped are never marked down.

### Squad of 3

| Time | Who | What to show |
| --- | --- | --- |
| 0:00 | Whole team | Meera's first day: 300 WhatsApp messages and nobody she knows. Open the live CampusVibe on a phone. |
| 1:00 | F2 · Posts | Sign up as a new student with a @handle. Try a weak password (refused), then a good one. |
| 2:00 | F1 · Profiles | Pick an emoji avatar and 3 interests. Discover: search a name, follow two people, open a profile and watch the counts change. |
| 3:00 | F2 · Posts | Post "Anyone up for a DSA study group?". Try 281 characters (refused). Tap 🔥 on a post: up by one; tap again: back down. |
| 4:00 | F3 · Feed | Log in as Meera (her feed has 14+ posts): show page 2, then 🔥 Trending. Report the spam post. |
| 5:00 | F3 · Feed | Log in as the moderator: vibe check, Hide. The spam post is gone from every feed. Show a student refused `/mod`. |
| 5:45 | Whole team | Vercel → Render → Atlas; the Swagger page; the green CI tick; the logs. One limitation and how you'd fix it. |

### Squad of 2 (A-26, B-26, T26, D-02)

Each of you demos your own column from handbook page 11. Trending, reporting and the vibe-check queue are not part of your demo.

| Time | Who | What to show |
| --- | --- | --- |
| 0:00 | Both | Meera's first day: 300 WhatsApp messages and nobody she knows. Open the live CampusVibe on a phone. |
| 1:00 | Student 1 · Profiles & Connections | Log in as Meera (wrong password first: refused). Edit the profile: emoji avatar and 3 interests. |
| 2:00 | Student 1 · Profiles & Connections | Discover: search a name, filter 🏸 Badminton, follow two people, open a profile and watch the counts change. Show that no reply contains an email. |
| 3:15 | Student 2 · Posts & Feed | Sign up as a new student with a @handle (weak password refused). Post "Anyone up for a DSA study group?"; try 281 characters (refused). |
| 4:15 | Student 2 · Posts & Feed | Tap 🔥: up by one, again: back down. As Meera, show the Following feed and page 2. Delete your own post; try someone else's (refused). |
| 5:15 | Both | The role-protected action: log in as the moderator, Hide the spam post; it is gone from every feed. A student trying to hide → 403. |
| 5:45 | Both | Vercel → Render → Atlas; the Swagger page; the green CI tick; the logs. One limitation and how you'd fix it. |

---

## Submit

- [ ] Repo tagged **v1.0** (`git tag v1.0` then `git push --tags`)
- [ ] README updated: what it does, live links, screenshots, how to run, demo **student** accounts (e.g. `meera@campusvibe.test`; the passwords go to your faculty privately, never in the README; never moderator details), who built what, known limits
- [ ] `docs/milestones.md` complete for 14 weeks
- [ ] Postman collections in `postman/`; Swagger live; CI green
- [ ] Your `wad-labs` repo up to date

## Your feature in four sentences

Each of you, in a squad of 2 or 3, answers for your own feature (squad of 2: Student 1 for Profiles & Connections, Student 2 for Posts & Feed).

> My feature is ______. A user can ______. The server checks that ______. The data lives in ______.

Good answers sound like: "Let me show you in the code." and "One weakness is …, and I'd fix it by …"

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 14
```

Start from: your finished repo. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## On the day

Open the live site 15 minutes early, log in once in each window (student and moderator), and keep a backup screen recording. If something breaks, stay calm and switch to it.

---

## The handbook pages for this week

![demo-day](screens/demo-day.png)
