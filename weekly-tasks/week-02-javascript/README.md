# Week 2 · Pages that respond

**This week:** draw people and posts from data with plain JavaScript; follow and 🔥 hype for real; count characters as you type.
**Topics:** JavaScript · the DOM · events · localStorage · Bootstrap modal and collapse
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 15–16)

> If HTML is the stage, JavaScript is the crew that reacts when you do something. localStorage is a small notebook kept inside the browser: your follows and hypes are still there after a refresh.

**Squad of 2:** Student 1: search, follow. Student 2: the 280 counter, 🔥 hype and the Following list. Together: the CSS transition. Trending and Report are optional.

---

## 1 · Together first

1. On each of your three pages, at the bottom, before `</body>`, add the supplied scripts and then your own. The order matters: each file uses the ones above it.

```html
<script src="vendor/bootstrap.bundle.min.js"></script>
<script src="js/data.js"></script>
<script src="js/helpers.js"></script>
<script src="js/me.js"></script>
<script src="js/discover.js"></script>   <!-- your page's own file -->
```

| Page | Its own files (in this order) |
| --- | --- |
| `discover.html` | `js/discover.js` |
| `new-post.html` | `js/hype.js`, `js/new-post.js` |
| `feed.html` | `js/hype.js`, `js/feed.js` |

2. `data.js` gives you `USERS`, `POSTS`, `FOLLOWS`, `findUser(id)` and `isFollowing(a, b)`. `me.js` says `ME = "u1"`: you are Meera until Week 9.
3. Clear localStorage before you test: F12 → Application → Local storage → right-click → Clear.
4. Use plain JavaScript this week: `var`, `function`, `for`, `if`. Modern syntax comes in Week 3.

Your Week 1 cards were typed by hand. This week JavaScript draws them, so **delete your hand-typed cards** from `#people`, `#latest` and `#feed` (keep the empty divs and their ids).

---

## 2 · Your part

### F1 · Profiles → `web/js/discover.js`

1. `showPeople(list)`: draw everyone except Meera and the moderator into `#people`, with a `for` loop and the supplied `personCard(user)`. **8 people.**

```js
function showPeople(list) {
  var box = document.getElementById("people");
  box.innerHTML = "";
  for (var i = 0; i < list.length; i++) {
    var user = list[i];
    if (user._id !== ME && user.role !== "MODERATOR") {
      box.innerHTML += personCard(user);
    }
  }
}
```

2. `applySearch()`: keep people whose name or handle contains the search text (lowercase both), then `showPeople`. Run it on every key press: `addEventListener("input", applySearch)`.
3. `toggleFollow(userId)`: Follow ↔ Following, saved with `saveList("following", list)`. Start the list from the sample data: Meera already follows u2, u3, u6, u7 (`isFollowing(ME, id)`). Show "Following" on the cards of people in the list.

### F2 · Posts → `web/js/new-post.js` and `web/js/hype.js`

1. `updateCounter()`: on every key press, show "47 / 280" in `#counter`. Over 280: add the class `too-long` (it turns red) and disable the Post button; back under, undo both.

```js
var counter = document.getElementById("counter");
counter.textContent = box.value.length + " / " + LIMIT;
if (box.value.length > LIMIT) {
  counter.classList.add("too-long");
  document.getElementById("postButton").disabled = true;
}
```

2. In `hype.js`, write `toggleHype(postId)` and `hypeCount(post)`, exactly as on handbook page 16:

```js
function toggleHype(postId) {
  var hyped = getList("hyped");
  var position = hyped.indexOf(postId);
  if (position === -1) {
    hyped.push(postId);          // not hyped yet: add it
  } else {
    hyped.splice(position, 1);   // hyped already: take it back
  }
  saveList("hyped", hyped);
}

function hypeCount(post) {
  var count = post.hypeCount;    // hypes already in the sample data
  var hyped = getList("hyped");
  if (hyped.indexOf(post._id) !== -1) {
    count = count + 1;           // plus Meera's own hype
  }
  return count;
}
```

3. `showLatest()`: the 5 newest posts (the **end** of `POSTS`) under "Latest on campus", each with `postCard(post, findUser(post.authorId), hypeCount(post))`. Put the post text in with **textContent**, never innerHTML. When 🔥 is tapped: `toggleHype`, update the number, and toggle the class `on` on the button (style.css already makes it grow a little).

### F3 · Feed → `web/js/feed.js`

1. `showFollowing()`: posts by Meera and the 4 people she follows, newest first: loop from the **end** of `POSTS` backwards. Use `isFollowing(ME, post.authorId)`. **14 posts.** Use F2's `hypeCount(post)` for the 🔥 number.
2. `showTrending()`: the supplied `topHyped(POSTS, 10)` gives the list; draw it. s21 (🔥 7) is first. Clicking the tabs switches between the two lists. *(Squad of 2: optional.)*
3. `openReport(postId)`: ⚑ Report opens a Bootstrap modal "Report this post?", with a "Why?" section that uses collapse. Nothing is sent until Week 4. Copy the modal markup from the Bootstrap docs page "Modal" into `feed.html`. *(Squad of 2: optional.)*

---

## 3 · Supplied for you

`data.js` (USERS, POSTS, FOLLOWS, findUser, isFollowing), `helpers.js` (personCard, postCard, getList, saveList, topHyped), `me.js` (ME), the `.hype` transition in `style.css`, and Bootstrap's modal and collapse.

---

## 4 · Done when

Start from: the supplied data.js; you are Meera (`ME = "u1"`); clear localStorage first.

- [ ] Discover shows 8 people; typing "ra" shows 2 (Rahul, Ananya)
- [ ] Follow Farhan, refresh: still Following
- [ ] 281 characters turns the counter red and disables Post
- [ ] s25 goes 🔥 6 → 7 → 6 with a small grow, and stays right after a refresh
- [ ] Following: 14 posts, newest first

**Squad of 3 only** (optional for a squad of 2):

- [ ] Trending starts with s21 (🔥 7); Report opens a modal

## Check your work

**In the browser (everyone):** go through the "Done when" list with Live Server. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 2` checks your script tags, runs your `toggleHype` and `hypeCount` on s25, and looks for the counter, search and Trending code.

## 5 · Viva

1. Walk through what happens when 🔥 is tapped twice.
2. Why does `hypeCount` start from `post.hypeCount` and not from 0?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W2 F2: hype toggles and survives a refresh`
- [ ] One line in `docs/milestones.md` · [ ] one screenshot, e.g. `w02-f2-hype.png`

Finished early? Remember the last tab (Following or Trending) with `saveList`. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
