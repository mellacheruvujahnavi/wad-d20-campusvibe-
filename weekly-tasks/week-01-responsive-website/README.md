# Week 1 · Four responsive pages

**This week:** CampusVibe's first four pages, looking right on a phone and on a laptop.
**Topics:** HTML5 · CSS3 · Bootstrap · Flexbox · Grid · media queries. **No JavaScript this week.**
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) · [New post and Feed](screens/see-it-2.png) · [the sketches](wireframes/) (handbook pages 12–14)

> **This week you only need `web/` and this folder.** Ignore `server/`, `client/`, `.github/` and `tools/` for now: they come later.

> HTML is the building. CSS and Bootstrap are the paint and furniture. Responsive design is furniture that rearranges itself when the room is small.

**Squad of 2:** Student 1 builds `discover.html`. Student 2 builds `new-post.html` and `feed.html` (Following only: the 🔥 Trending tab can be just a label). Together: `index.html`.

### How to read this page

Each page below is built in small steps, the same way every time:

1. **Start here**: the smallest thing that works. Do it, save, look at it in the browser.
2. **Then**: add one thing at a time, checking the browser after each.
3. **Finished**: what the page shows at the end of the week.

Get "Start here" working before you read further. Copy, change, look: that is how everyone learns HTML.

**The sketches are layout references, not pixel-perfect designs.** Match the boxes and their order. Your colours, fonts, spacing and styling are your choice.

---

## 1 · Together first: the home page (whole squad, about 30 min)

Lead: create the repo from the template (see the main README). Everyone: clone it, then in VS Code right-click `web/index.html` → **Open with Live Server**.

**Start here**

1. Open `web/index.html`. The navbar and the banner text "Find your people on campus" are already there.
2. Where it says `TODO`, add **one** button:

```html
<a class="btn btn-vibe" href="#">Sign up</a>
```

Save and look.

**Then**

3. Add a second button next to it: **Log in** (`class="btn btn-outline-dark"`). Both do nothing yet: real accounts come in Week 11.
4. Click every link in the navbar: Home, Feed, Discover, New post. Each opens its page (empty for now).
5. Make the window narrow (F12 → phone icon, width 360): the navbar folds into ☰. Click ☰: the menu opens. Bootstrap does that for you.

**Finished:** a banner with a heading, one line of text and two buttons. Commit and push together: `W1 together: home page`.

![Home](wireframes/home.png)

---

## 2 · Your part

Your page is already there with the navbar, a heading and `TODO` comments: `discover.html`, `new-post.html` or `feed.html`. Replace each `TODO` with your HTML. Keep the `id="..."` names: Week 2 uses them.

### F1 · Profiles → `web/discover.html`

**Start here: one person card**

1. Inside `<div id="people" class="people-grid">`, write **one** card:

```html
<article class="person-card text-center">
  <div class="avatar peach">🦊</div>
  <h3 class="h6 mt-2">Rahul Varma</h3>
  <p class="handle">@rahul.dev · CSE · Year 2</p>
  <div>
    <span class="chip">💻 Coding</span>
    <span class="chip">🎮 Gaming</span>
    <span class="chip">🏏 Cricket</span>
  </div>
  <button class="btn btn-vibe btn-sm mt-2">Follow</button>
</article>
```

2. Save and look. Name each part out loud: avatar, name, @handle · branch · year, interests, Follow.

**Then**

3. Copy it to make a **second** card: Ananya Rao, 🐰 on lilac, @ananya.r · ECE · Year 2, Badminton · Art · Music. The 8 people are in the [sketch](wireframes/discover.png).
4. Turn the cards into a grid. Add this to `css/style.css`, save, and widen the window:

```css
.people-grid {
  display: grid;
  grid-template-columns: 1fr;          /* phone: 1 per row */
  gap: 16px;
}
@media (min-width: 992px) {
  .people-grid {
    grid-template-columns: repeat(4, 1fr);   /* laptop: 4 per row */
  }
}
```

5. Add cards until you have **8**, in the sketch's order. Meera (you) and the moderator are not on Discover.
6. Above the grid: a search box with a label (`id="searchBox"`, placeholder "Search names or @handles…"). Under it, in `<div id="chips" class="chip-row">`, six chips: 💻 Coding · 🏸 Badminton · 🎧 Music · 🏏 Cricket · 🎨 Art · 📷 Photography. Side by side with Flexbox:

```css
.chip-row {
  display: flex;
  flex-wrap: wrap;   /* chips go onto a second line on a narrow phone */
  gap: 6px;
}
```

**Finished:** a search box, a row of chips and 8 person cards, 1 per row on a phone and 4 on a laptop. The search and Follow do nothing yet (Week 2).

![Discover](wireframes/discover.png)

### F2 · Posts → `web/new-post.html`

**Start here: the text box**

1. Inside the `<section class="post-card mb-4">`, write a labelled text box:

```html
<label class="form-label" for="postText">New post</label>
<textarea class="form-control" id="postText" rows="4"
          placeholder="What's happening on campus?"></textarea>
```

2. Save and look. Click the label: the cursor jumps into the box. That is what `for` and `id` do.

**Then**

3. Under the box, one row with the counter on the left and the button on the right (Flexbox):

```html
<div class="d-flex justify-content-between align-items-center mt-2">
  <span class="counter" id="counter">0 / 280</span>
  <button class="btn btn-vibe" id="postButton">Post</button>
</div>
```

4. Put your avatar (🐼 on mint: `<span class="avatar mint">🐼</span>`) on the left of the text box, as in the [sketch](wireframes/new-post.png). Hint: `d-flex gap-2` around the avatar and the box.
5. Under "Latest on campus", inside `<div id="latest">`, write one post card:

```html
<article class="post-card mb-3">
  <div class="d-flex gap-2 align-items-center">
    <span class="avatar lemon">🐙</span>
    <div><b>Deal Guru</b> <span class="handle">@free.deals4u · 10 Dec</span></div>
  </div>
  <p class="mt-2 mb-1">Earn ₹5000 per day from your hostel room!!! Message me now, limited…</p>
  <span>🔥 Hype · 0</span>
</article>
```

6. Copy it for the other 4 posts in the sketch, newest first.

**Finished:** your avatar, a labelled text box, "0 / 280", a Post button, and 5 post cards with 🔥 counts.

![New post](wireframes/new-post.png)

### F3 · Feed → `web/feed.html`

*Squad of 2: Student 2 builds this page too, with the **Following** tab and post cards only. The 🔥 Trending tab and ⚑ Report are optional: leave them out or add them as plain labels.*

**Start here: the two tabs**

1. Inside `<ul class="nav nav-tabs mb-3">`:

```html
<li class="nav-item"><a class="nav-link active" id="tabFollowing" href="#">Following</a></li>
<li class="nav-item"><a class="nav-link" id="tabTrending" href="#">🔥 Trending</a></li>
```

2. Save and look: two tabs, Following is selected.

**Then**

3. Inside `<div id="feed">`, write one post card. Flexbox puts 🔥 on the left and ⚑ Report on the right:

```html
<article class="post-card mb-3">
  <div class="d-flex gap-2 align-items-center">
    <span class="avatar pink">🦄</span>
    <div><b>Sneha Iyer</b> <span class="handle">@sneha.designs · 9 Dec</span></div>
  </div>
  <p class="mt-2 mb-1">Made a dark-mode version of our timetable. Your eyes at 11 p.m.…</p>
  <div class="d-flex justify-content-between">
    <span>🔥 Hype · 2</span>
    <span>⚑ Report</span>
  </div>
</article>
```

4. Copy it for the other 4 posts in the [sketch](wireframes/feed.png): Ananya, Karthik, Rahul, Sneha. Newest first.
5. Under the list, a **Load more** button (`btn btn-outline-secondary`). It does nothing yet.

**Finished:** Following and 🔥 Trending tabs, 5 post cards with 🔥 counts and ⚑ Report, and Load more. *(Squad of 2: the Following tab, 5 post cards with 🔥 counts, and Load more.)*

![Feed](wireframes/feed.png)

---

## 3 · Supplied for you

- `web/index.html`, `discover.html`, `new-post.html`, `feed.html`: the navbar, headings and `TODO` comments. The navbar's ☰ button works through `vendor/bootstrap.bundle.min.js`, so you write **no JavaScript** this week.
- `web/css/style.css` with CampusVibe colours and the classes the examples use (`person-card`, `post-card`, `avatar` and its colours, `chip`, `handle`, `btn-vibe`). Add your own styles below them.

---

## 4 · Done when (this week's deliverable)

Open each page with Live Server. Press F12 → phone icon → set the width to 360.

- [ ] All four pages open from the navbar
- [ ] At 360 px nothing scrolls sideways, and the navbar folds into ☰
- [ ] Discover: a search box, 6 chips and 8 people, 1 per row on a phone, 4 on a laptop
- [ ] New post: avatar, labelled text box, "0 / 280", Post, and 5 posts with 🔥 counts
- [ ] Feed: the Following tab, 5 posts with 🔥 counts, and Load more
- [ ] Every form field has a label

**Squad of 3 only** (optional for a squad of 2):

- [ ] Feed: the 🔥 Trending tab, and ⚑ Report on each post

Not done yet? That's fine: show your faculty how far you got ("Start here" plus some "Then" steps) and finish before Week 2.

## Check your work

**In the browser (everyone):** go through the "Done when" list above with Live Server and F12 → phone icon. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 1` in a terminal at the repo folder gives a ✓/✗ list for your files. You don't need Node until Week 4.

## 5 · Viva

1. Where did you use Flexbox, and where Grid? Why each?
2. Which lines of CSS change your page between a phone and a laptop?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W1 F1: discover page with 4-column grid`
- [ ] One line in `docs/milestones.md`
- [ ] One screenshot in `docs/screenshots/`, e.g. `w01-f1-phone.png`

Finished early? Make an "About CampusVibe" page. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)

![see-it-2](screens/see-it-2.png)
