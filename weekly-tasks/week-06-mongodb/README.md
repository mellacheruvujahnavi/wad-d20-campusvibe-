# Week 6 · A real database

**This week:** design the collections, load the sample data with a seed script, and add the indexes that keep the rules.
**Topics:** MongoDB · Mongoose schemas · CRUD · seed scripts · indexes
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 23–24)

> MongoDB is the fest's register. A collection is one register, a document is one filled-in line, a schema is the printed form, and a unique index is the rule "one line per person".

**Squad of 2:** Student 1: the User model. Student 2: the Post model. Together: the seed (GAP 3), with the supplied Follow model. GAP 4 (reports) is optional.

---

## 1 · Together first

1. Install **MongoDB Community Server** and **MongoDB Compass** (mongodb.com). On Windows, MongoDB runs as a service: if it isn't answering, press Win, type **Services**, find **MongoDB Server**, click **Start**.
2. In VS Code, copy `server/.env.example` and rename the copy to `server/.env` (right-click → Copy, Paste, rename). It already points to `mongodb://127.0.0.1:27017/campusvibe`. `.env` is never committed.
3. In Compass, connect to `mongodb://127.0.0.1:27017`.
4. Supplied: `db.js`, `seed/seed.js` with **one gap per collection**, `scripts/try-template.js` (create, find, update, delete), and the finished **Follow** and **Report** models to learn from. Each has a two-field unique index.
5. Try the template now: `node scripts/try-template.js` (in `server/`). It prints four steps.

---

## 2 · Your part

### F1 · Profiles → `models/User.js` · seed GAP 1 · `scripts/try-users.js`

1. The User schema: `name`, `handle` and `email` (required, **unique**), `role` (`enum: ["STUDENT", "MODERATOR"]`, default STUDENT), `branch`, `year` (1 to 4), `bio` (maxlength 120), `interests`, `avatar`, `colour`. Keep `_id: String` (the sample ids are "u1"…). A password hash comes in Week 11.
2. Uncomment GAP 1 in `seed/seed.js`.
3. Copy the try-template to `scripts/try-users.js`, change it to the User model, then try a **duplicate handle** (`meera.codes`) and see it fail.

### F2 · Posts → `models/Post.js` · seed GAP 2 · `scripts/try-posts.js`

1. The Post schema with its rules (handbook page 24):

```js
const postSchema = new mongoose.Schema({
  _id: String,                                                      // "s25"
  authorId: { type: String, ref: "User", required: true },
  text: { type: String, required: true, minlength: 1, maxlength: 280 },
  hypedBy: [String],                                                // who hyped it
  hypeCount: { type: Number, default: 0 },                          // how many
  hidden: { type: Boolean, default: false }
}, { timestamps: true });

postSchema.index({ authorId: 1, createdAt: -1 });   // a profile's posts
postSchema.index({ hypeCount: -1 });                // Trending
```

2. Uncomment GAP 2 in `seed/seed.js`.
3. Copy the try-template to `scripts/try-posts.js`, then try a **281-character post** and see it fail.

### F3 · Feed → seed GAP 3 and GAP 4 · `scripts/try-follows.js`

1. Read the supplied `models/Follow.js` and `models/Report.js`: what does each unique index stop? Don't change them.
2. Uncomment GAP 3 (follows) and GAP 4 (reports) in `seed/seed.js`.
3. Copy the try-template to `scripts/try-follows.js`, then try a **duplicate follow** (u1 follows u2 again) and see it fail.

When all gaps are filled, in `server/`:

```
npm run seed
```

```
Seeding: LAPTOP (your own MongoDB)
Connected to MongoDB: campusvibe
Users 10 · Posts 40 · Follows 22 · Reports 2
```

Run it twice: still the same numbers, because it empties each collection first.

**The seed is safe by design.** Before it connects, the supplied `checkSeedSettings()` checks `.env`. It only runs against your laptop's MongoDB (`127.0.0.1`); anything else stops it with a message, and **nothing is deleted**. Seeding the class online database is a separate, faculty-guided step in Week 13. Don't move or remove that check.

---

## 3 · Supplied for you

`db.js`, the seed data files, the `seed.js` outline, the try-template, and the Follow and Report models.

---

## 4 · Done when

Start from: an empty campusvibe database, then `npm run seed`.

- [ ] Compass shows 10 users, 40 posts, 22 follows, 2 reports (squad of 2: reports optional), even after seeding twice
- [ ] Each try-script prints its four steps
- [ ] A 281-character post, a duplicate handle and a duplicate follow all fail
- [ ] Your indexes appear in Compass → Indexes

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 6`. It has two parts:

1. **Your schemas**: checked without a database (fields, rules, indexes, the try-scripts).
2. **Your database**: connects to MongoDB and checks the counts, the real indexes and that duplicates are refused.

If part 2 says MongoDB isn't answering, start it (Services → MongoDB Server → Start), check Compass connects, and run the check again.

## 5 · Viva

1. Which rules does your schema enforce, and when are they checked?
2. How does a unique index stop someone following twice?

## 6 · Before you leave

- [ ] Commit and push (never `.env`), e.g. `W6 F2: Post schema with Trending index` · [ ] one line in `docs/milestones.md` · [ ] screenshot of Compass, e.g. `w06-f1-compass.png`

Finished early? Use Compass "Explain" to see your index being used. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
