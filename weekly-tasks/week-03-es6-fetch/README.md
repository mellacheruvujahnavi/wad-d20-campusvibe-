# Week 3 · Modern JavaScript and live data

**This week:** load people and posts from JSON files with fetch, show loading and error states, and tidy your code with ES6.
**Topics:** ES6+ · arrow functions · destructuring · spread · template literals · async/await · fetch
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 17–18)

> fetch is like ordering food online: you place the order, you wait (loading), and it either arrives or you get "sorry, try again" (error).

**Squad of 2:** Student 1: load people with fetch. Student 2: load posts and the feed with fetch. Together: the public API in class.

---

## 1 · Together first

1. Remove `<script src="js/data.js"></script>` from your three pages. Keep `helpers.js`, `me.js` and your own files.
2. The data now comes from `web/data/users.json`, `posts.json` and `follows.json`.
3. Always open pages through **Live Server**: fetch doesn't work on `file://`.
4. In class you also fetch from a public API on the internet. The code is the same.

---

## 2 · Your part

Each of you uses, at least once: an **arrow function**, **destructuring** and a **template literal**. F2 also uses **spread**.

### F1 · Profiles → `web/js/discover.js`

1. `loadPeople()` with `async` / `await`: a spinner first, then the cards.

```js
const loadPeople = async () => {
  const box = document.getElementById("people");
  box.innerHTML = '<div class="spinner-border" role="status"></div>';
  try {
    const response = await fetch("data/users.json");
    if (!response.ok) {
      throw new Error("Could not load people");
    }
    const users = await response.json();
    showPeople(users);
  } catch (error) {
    box.innerHTML = '<p>Sorry, people could not be loaded.</p><button class="btn btn-vibe" onclick="loadPeople()">Try again</button>';
  }
};
```

2. If it fails, show a message and a **Try again** button (above).
3. Rewrite the card code with an arrow function, a template literal and destructuring: `const card = ({ name, handle, avatar }) => \`…${name}…\`;`

### F2 · Posts → `web/js/new-post.js`

1. Load `posts.json` with fetch and show the 5 newest under "Latest on campus".
2. Post adds a new post to the **top** of the list with spread: `posts = [newPost, ...posts];` and draws the list again. (It is only in this page until Week 4.)
3. Use arrow functions and destructuring: `const { text, hypeCount } = post;`

### F3 · Feed → `web/js/feed.js`

1. `loadFeed()` fetches `posts.json`, then `follows.json`, one after the other:

```js
async function loadFeed() {
  showLoading();
  try {
    const postsResponse = await fetch("data/posts.json");
    if (!postsResponse.ok) {
      throw new Error("Could not load posts");
    }
    const posts = await postsResponse.json();
    const followsResponse = await fetch("data/follows.json");
    if (!followsResponse.ok) {
      throw new Error("Could not load follows");
    }
    const follows = await followsResponse.json();
    showFollowingFeed(posts, follows);   // your Week 2 code, with fetched data
  } catch (error) {
    showError("Sorry, the feed could not be loaded. Please try again.");
  }
}
```

2. Check `response.ok` each time; a spinner, then the feed or the error with Try again.
3. Reuse your Week 2 drawing code, tidied with arrow functions and template literals. People's names come from `users.json` (fetch it too).

---

## 3 · Supplied for you

The three JSON files in `web/data/`. `helpers.js` and `me.js` stay.

---

## 4 · Done when

Start from: the supplied JSON files, via Live Server; clear localStorage.

- [ ] Each data page shows a spinner, then its data
- [ ] Renaming `posts.json` shows the error and Try again (rename it back!)
- [ ] Meera's Following feed still has 14 posts (squad of 3: Trending still starts with s21)
- [ ] Each of you uses an arrow function, destructuring and a template literal; F2 also uses spread

## Check your work

**In the browser (everyone):** the "Done when" list above, with Live Server.

**Optional, if Node.js is installed:** `node tools/check.js 3`.

## 5 · Viva

1. What exactly does `await` wait for?
2. Why should users see a loading state?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W3 F3: feed loads from JSON with loading and error`
- [ ] One line in `docs/milestones.md` · [ ] one screenshot, e.g. `w03-f3-error.png`

Finished early? Show "2 hours ago" instead of the date. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
