# Week 9 · Profiles, addresses and "who am I?"

**This week:** give each screen its own address, add profile pages and moderator pages, and share "who am I?" across the whole app.
**Topics:** React Router · route parameters · nested routes · Context API
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 29–30)

> Context is the college's announcement system: one place speaks and every room hears. That's how the navbar, the composer and every 🔥 button know who you are.

**Squad of 2:** Student 1: ProfilePage `/u/:handle`. Student 2: MeContext. Together: the routes, Layout and the nested `/mod` route; ReportsPage can be a simple "Vibe check" heading (the reports table is optional).

---

## 1 · Together first

1. In `client/`: `npm install react-router-dom`
2. **Pull before editing `App.jsx`**: you all touch it. Write the routes and a Layout with the Navbar and an `<Outlet />`:

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="feed" element={<FeedPage />} />
      <Route path="discover" element={<DiscoverPage />} />
      <Route path="u/:handle" element={<ProfilePage />} />
      <Route path="new" element={<NewPostPage />} />
      <Route path="mod" element={<ModLayout />}>
        <Route path="reports" element={<ReportsPage />} />
      </Route>
    </Route>
  </Routes>
</BrowserRouter>
```

3. `Layout` is a small function in `App.jsx` (or `components/Layout.jsx`): `<Navbar />` and `<main className="container py-4"><Outlet /></main>`. The Navbar links become `<Link to="/feed">`. The old `page` state goes.

---

## 2 · Your part

### F1 · Profiles → `pages/ProfilePage.jsx`

1. Route `/u/:handle`: read the handle with `const { handle } = useParams();`
2. Show the profile, its counts (posts · followers · following) and that person's posts, using **F2's `PostCard`**. Unknown handle: "No one with that handle".
3. Every name and @handle in the app links to the profile: `<Link to={"/u/" + user.handle}>`.

### F2 · Posts → `context/MeContext.jsx` · `components/Navbar.jsx`

1. `MeContext` (supplied outline) holds `me` (a user id) and `setMe`. Wrap the app in `main.jsx`: `<MeProvider><App /></MeProvider>`.
2. A **"Viewing as"** picker in the Navbar: Meera (u1), Ananya (u3) or Moderator (u9). It calls `setMe`:

```jsx
const { me, setMe } = useMe();
<select value={me} onChange={(e) => setMe(e.target.value)}>
  <option value="u1">Meera</option>
  <option value="u3">Ananya</option>
  <option value="u9">Moderator</option>
</select>
```

3. The Composer and 🔥 buttons read `me` instead of a fixed `"u1"`: the composer shows that person's avatar.

### F3 · Feed → `pages/ModLayout.jsx` · `pages/ReportsPage.jsx`

1. `/mod` uses `ModLayout`: a sidebar ("Vibe check") and an `<Outlet />`.
2. Nested route `/mod/reports`: the 2 reported posts from `reports.json`, in a table with **Hide** and **Keep** (not connected yet). *(Squad of 2: optional.)*
3. Show the mod pages only when `me` is the moderator; anyone else sees "Moderators only".

---

## 3 · Supplied for you

`reports.json` in `client/public/data/`, and the `MeContext.jsx` outline.

---

## 4 · Done when

Start from: the supplied JSON data; Viewing as Meera unless it says otherwise.

- [ ] `/u/meera.codes` shows 2 posts · 2 followers · 4 following, even after a refresh
- [ ] `/u/nobody` shows "No one with that handle"
- [ ] Viewing as Ananya: the composer shows her 🐰 avatar
- [ ] As Moderator, `/mod/reports` shows the sidebar and 2 posts (squad of 2: the sidebar)

## Check your work

Open a terminal in the repo folder and run `node tools/check.js 9`. Then check each address in the browser, with a refresh.

## 5 · Viva

1. What is a route parameter, and where do you read it?
2. Why is "who am I?" in Context instead of passed down as props?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W9 F1: profile page at /u/:handle` · [ ] one line in `docs/milestones.md` · [ ] screenshot, e.g. `w09-f1-profile.png`

Finished early? Highlight the current page in the navbar with `NavLink`. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
