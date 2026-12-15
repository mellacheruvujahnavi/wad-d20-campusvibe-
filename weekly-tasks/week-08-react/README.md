# Week 8 · Hello, React

**This week:** rebuild CampusVibe's screens in React as small, reusable components.
**Topics:** components · JSX · props · useState · useEffect
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 27–28)

> React is LEGO. Design a PostCard once and use it 40 times. Props are what's printed on each card; state is what a component remembers, like whether you've hyped it.

**Squad of 2:** Student 1: PersonCard, DiscoverPage. Student 2: PostCard, Composer, FeedPage (Following). Together: the Navbar. The 🔥 Trending tab is optional.

---

## 1 · Together first

In a **second** terminal at the repo folder:

```
cd client
npm install
npm run dev
```

1. Open http://localhost:5173. The supplied Vite app has Bootstrap, the Navbar and the JSON data in `client/public/data/`.
2. Until next week, `App.jsx` shows one page at a time with a simple `page` state: click Home, Feed, Discover, New post.
3. Every component file has `TODO` comments. Open `components/PostCard.jsx` together and read it.

---

## 2 · Your part

### F1 · Profiles → `components/PersonCard.jsx` · `pages/DiscoverPage.jsx`

1. `PersonCard` shows one person from its props. Draw the interests with `.map`, each with a `key`:

```jsx
{user.interests.map((interest) => (
  <span className="chip" key={interest}>{interest}</span>
))}
```

2. `DiscoverPage` loads `/data/users.json` in `useEffect`; keep everyone except `"u1"` and the moderator.
3. Keep the search text and the chosen interest in `useState`; `shown` is people whose name or handle contains the text, and who have the interest (if one is chosen).

### F2 · Posts → `components/PostCard.jsx` · `components/Composer.jsx` · `pages/NewPostPage.jsx`

1. `PostCard` shows one post; its 🔥 button keeps `hyped` in state:

```jsx
function PostCard(props) {
  const post = props.post;
  const author = props.author;
  const [hyped, setHyped] = useState(false);   // temporary: resets on refresh
  let count = post.hypeCount;
  let label = "Hype";
  if (hyped) {
    count = count + 1;
    label = "Hyped";
  }
  return (
    <div className="post-card mb-3">
      <b>{author.name}</b> <span className="handle">@{author.handle}</span>
      <p className="post-text">{post.text}</p>
      <button className="hype" onClick={() => setHyped(!hyped)}>🔥 {label} · {count}</button>
    </div>
  );
}
```

2. `Composer` is a controlled text box with a live "47 / 280"; over 280 it turns red and Post is disabled.
3. Post adds the new card to the list in `NewPostPage`'s state: `setPosts([...posts, newPost])`.

### F3 · Feed → `pages/FeedPage.jsx` · `components/FeedTabs.jsx`

1. `FeedTabs` switches between Following and 🔥 Trending (the tab is state in FeedPage). *(Squad of 2: Trending optional.)*
2. `FeedPage` loads `posts.json`, `follows.json` and `users.json` in `useEffect`. `following` = Meera's and her follows' posts, not hidden, newest first (14). `trending` = visible posts by `hypeCount`, first 10.
3. It **reuses F2's `PostCard`** for every post: `<PostCard key={post._id} post={post} author={…} />`.

---

## 3 · Supplied for you

The Vite app, Bootstrap, the Navbar, `index.css`, and `users.json`, `posts.json`, `follows.json`, `reports.json` in `client/public/data/`.

---

## 4 · Done when

Start from: the supplied JSON data; you are Meera.

- [ ] The app runs at localhost:5173
- [ ] 🏸 Badminton shows 3 people; s25 goes 🔥 6 → 7 → 6
- [ ] `PostCard` is used inside `FeedPage` (squad of 3: Trending starts with s21)
- [ ] No "unique key" warning in the browser console (F12 → Console)

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 8`. It builds your React app (a few seconds) and checks each component. Then go through the "Done when" list in the browser.

## 5 · Viva

1. What is the difference between props and state? Point to one of each.
2. Why does FeedPage reuse PostCard instead of drawing posts itself?

## 6 · Before you leave

- [ ] Commit and push, **including `client/package-lock.json`** (npm made it; commit it, never delete it) · [ ] one line in `docs/milestones.md` · [ ] screenshot, e.g. `w08-f2-postcard.png`

Finished early? An "Everyone's caught up ✨" message at the end of the feed. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
