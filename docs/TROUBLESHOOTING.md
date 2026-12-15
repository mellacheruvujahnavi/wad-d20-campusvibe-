# Stuck? Find your error here

Look for the words you see on screen. Still stuck after 15 minutes? Ask your squad, then your faculty.

## Git

| You see | Do this |
| --- | --- |
| `! [rejected] ... (fetch first)` when you push | A teammate pushed first. `git pull`, check the app still runs, then `git push`. |
| `CONFLICT (content): Merge conflict in ...` | Open the file in VS Code. Pick **Accept Both** or the right part, save, then `git add .`, `git commit`, `git push`. |
| `Permission denied` / `403` on push | Your lead hasn't invited you, or you haven't accepted the email invite. |
| `.env` shows in `git status` | Never commit it. Check `.gitignore` has `.env`. If already committed: `git rm --cached server/.env`, commit. |

## Weeks 1–3 · web/

| You see | Do this |
| --- | --- |
| Page looks plain, no Bootstrap | Open the page with **Live Server** (right-click → Open with Live Server). Check the `<link href="vendor/bootstrap.min.css">` line. |
| ☰ button does nothing | `vendor/bootstrap.bundle.min.js` must load at the bottom of the page. |
| `personCard is not defined` / `getList is not defined` | Load `js/helpers.js` **before** your own script (Week 2). |
| `hypeCount is not defined` | `new-post.html` and `feed.html` must load `js/hype.js` **before** their own script. |
| Emojis (🔥 🐼) show as boxes | Save the file as UTF-8 (VS Code, bottom right). The page needs `<meta charset="utf-8">`. |
| `POSTS is not defined` | Add `<script src="js/data.js"></script>` **before** your own script (Week 2). |
| `Failed to fetch` / `CORS` on `file://` | Week 3: open the page with Live Server. The address must start `http://127.0.0.1:5500`. |
| Nothing happens, no error | Press F12 → **Console**. Red text tells you the file and line. |

## Weeks 4–7 · server/

| You see | Do this |
| --- | --- |
| `Cannot find module 'express'` | Run `npm install` inside `server/`. |
| `EADDRINUSE: address already in use :::5000` | The server is already running in another terminal. Close it (Ctrl+C), or close the old terminal. |
| `501 … not built yet` | That endpoint is still a stub. Its owner writes it (the message says who). |
| `Cannot POST /api/…` | The address is wrong, or the router isn't exported with `module.exports = router`. |
| `req.body` is `undefined` | In Postman: Body → **raw** → **JSON**. |
| Postman: `Could not send request` | The server isn't running. `npm run dev` in `server/`. |
| `MongooseServerSelectionError` / `ECONNREFUSED 127.0.0.1:27017` | MongoDB isn't running. Start the MongoDB service (Windows: Services → MongoDB Server → Start). |
| `MONGODB_URI is missing` | Copy `server/.env.example` to `server/.env`. |
| `E11000 duplicate key` | That `_id`, handle, email or follow already exists. That is the unique index working. `npm run seed` resets the data. |
| `Cast to ObjectId failed` | Your schema is missing `_id: { type: String }`. Our ids are text like `u1` and `s25`. |

## Weeks 8–13 · client/

| You see | Do this |
| --- | --- |
| `'vite' is not recognized` | Run `npm install` inside `client/`. |
| Blank white page | F12 → Console. Usually a typo in a component, or a missing `export default`. |
| `Each child in a list should have a unique "key" prop` | Add `key={item._id}` to the outer element inside `.map(...)`. |
| `useMe` returns `null` | Wrap `<App />` in `<MeProvider>` in `main.jsx` (Week 9). |
| `useAuth` returns `null` | Wrap `<App />` in `<AuthProvider>` in `main.jsx` (Week 11). |
| `useNavigate() may be used only in the context of a <Router>` | Everything using the router must be inside `<BrowserRouter>`. |
| `blocked by CORS policy` | Week 10: `npm install cors` in `server/`, uncomment the cors lines, check `CLIENT_ORIGIN` in `server/.env`. |
| `Failed to fetch` in React | The API isn't running. Two terminals: `server/` and `client/`. |
| `401 Please log in` after Week 11 | Log in again: the token lasts 8 hours. |
| `Seed failed: Set DEMO_PASSWORD and MODERATOR_PASSWORD…` or `… must be 10+ characters…` | Online seed only (Week 13): add both to `server/.env` for the one-time seed, 10+ characters, not `Campus@123`. Nothing was deleted. |
| `Seed failed: MONGODB_URI is not your laptop's MongoDB…` | `server/.env` points to an online database. For your laptop use `mongodb://127.0.0.1:27017/campusvibe`. For the class database, follow Week 13. Nothing was deleted. |
| `docker: command not found` / `docker is not recognized` | Install Docker Desktop and start it (whale icon in the taskbar). Open a new terminal. |
| Docker: `WSL 2 installation is incomplete` | Follow the link Docker shows to install the WSL 2 update, then restart. |
| Container stops with `ECONNREFUSED 127.0.0.1:27017` | Inside a container, 127.0.0.1 is the container. Add `-e MONGODB_URI=mongodb://host.docker.internal:27017/campusvibe` to `docker run`. |
| Docker: `npm ci` fails, "no package-lock.json" | Run `npm install` in `server/`, commit `package-lock.json`, build again. |
| Online: page addresses give 404 on refresh | Keep `client/vercel.json` in the repo. |
| Online: React can't reach the API | Vercel `VITE_API_URL` = your Render address; Render `CLIENT_ORIGIN` = your Vercel address. Redeploy both. |

## The self-check

| You see | Do this |
| --- | --- |
| `The API is not answering at http://localhost:5000` | Start the server first: `npm run dev` in `server/`. |
| A ✗ you think is wrong | Start from what the check says (e.g. `npm run seed`, restart the server) and run it again. Still wrong? Show your faculty. |
