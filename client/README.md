# client/ · the CampusVibe React app (Weeks 8–13)

Open a second terminal in this folder, then:

```
npm install
npm run dev
```

Open http://localhost:5173. You should see the navbar and the home page.

After your first `npm install`, commit `package-lock.json`.

## What is in here

| File | What it is | When |
| --- | --- | --- |
| `src/App.jsx` | Shows one page at a time. Week 9: becomes your routes. | Week 8 |
| `src/components/Navbar.jsx`, `src/pages/HomePage.jsx` | Built together | Week 8 |
| `public/data/*.json` | Sample people (no emails), posts, follows; `reports.json` from Week 9 | Weeks 8–9 |
| `src/api.js` | One small function per endpoint (`getFeed`, `hype`, `follow`…) | Week 10 |
| `src/components/Pager.jsx` | ‹ Prev 1/2 Next › | Week 10 |
| `src/context/AuthContext.jsx` | Remembers who is logged in | Week 11 |
| `src/pages/LoginPage.jsx`, `SignupPage.jsx` | Form layouts, no logic yet | Week 11 |
| `vercel.json` | Lets page addresses work after deploying | Week 13 |

## Your files (starters with TODOs)

| Owner | Week 8 | Week 9 | Week 10 | Week 11 |
| --- | --- | --- | --- | --- |
| F1 · Profiles | `PersonCard`, `DiscoverPage` | `ProfilePage` | `SettingsPage`, follow | `LoginPage` |
| F2 · Posts | `PostCard`, `Composer`, `NewPostPage` | `context/MeContext` + "Viewing as" | post, hype, delete | `SignupPage` |
| F3 · Feed | `FeedTabs`, `FeedPage` | `ModLayout`, `ReportsPage` | feed pages, Trending, vibe check | `ProtectedRoute` |
| Together | `HomePage`, `Navbar` | `App.jsx` routes | `cors`, api.js | `AuthProvider` in main.jsx |

Squad of 2: Student 1 takes the F1 column; Student 2 takes F2 and the Following part of F3. Trending, reporting and the vibe-check page are optional for pairs.
