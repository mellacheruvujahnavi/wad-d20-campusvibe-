#!/usr/bin/env node
// CampusVibe · self-check for every week.
//
//   node tools/check.js <week>              e.g.  node tools/check.js 4
//   node tools/check.js 13 <api-url> [<client-url>]
//
// Run it from the repo folder (the one with README.md). It needs Node 22, nothing else.
// A green ✓ means the check passed. A red ✗ tells you what it expected and what it got.
// It is a quick self-check, not your grade: your faculty still looks at the app running live.

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const WEEK = Number(args[0]);
let API = "http://localhost:5000";

// ---------- printing ----------
const useColour = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code, text) => (useColour ? "\x1b[" + code + "m" + text + "\x1b[0m" : text);
const green = (t) => paint("32", t);
const red = (t) => paint("31", t);
const grey = (t) => paint("90", t);
const bold = (t) => paint("1", t);
const yellow = (t) => paint("33", t);

let passed = 0;
let failed = 0;
const byOwner = {};

function result(owner, label, ok, detail) {
  byOwner[owner] = byOwner[owner] || { passed: 0, failed: 0 };
  if (ok) {
    passed++;
    byOwner[owner].passed++;
    console.log("  " + green("✓") + " " + grey("[" + owner + "]") + " " + label);
  } else {
    failed++;
    byOwner[owner].failed++;
    console.log("  " + red("✗") + " " + grey("[" + owner + "]") + " " + label);
    if (detail) console.log("      " + yellow("→ " + detail));
  }
}

// Runs one check. fn returns true, or a string explaining what went wrong.
async function check(owner, label, fn) {
  try {
    const outcome = await fn();
    if (outcome === true) result(owner, label, true);
    else result(owner, label, false, typeof outcome === "string" ? outcome : "not yet");
  } catch (error) {
    if (error && error.serverDown) throw error;
    result(owner, label, false, error && error.message ? error.message : String(error));
  }
}

function byEye(text) {
  console.log("  " + grey("☐ [check by eye] " + text));
}

function section(title) {
  console.log("\n" + bold(title));
}

// ---------- files ----------
function file(rel) {
  return path.join(ROOT, rel);
}

function exists(rel) {
  return fs.existsSync(file(rel));
}

function read(rel) {
  return exists(rel) ? fs.readFileSync(file(rel), "utf8") : "";
}

// Removes comments so TODO notes in the starter files don't count as your code.
function code(rel) {
  let text = read(rel);
  text = text.replace(/<!--[\s\S]*?-->/g, "");
  text = text.replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, "");
  text = text.replace(/\/\*[\s\S]*?\*\//g, "");
  text = text.replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");
  return text;
}

function count(text, regex) {
  const matches = text.match(new RegExp(regex.source, regex.flags.includes("g") ? regex.flags : regex.flags + "g"));
  return matches ? matches.length : 0;
}

function needFile(rel) {
  return exists(rel) ? true : "missing file " + rel;
}

function has(rel, regex, what) {
  if (!exists(rel)) return "missing file " + rel;
  return regex.test(code(rel)) ? true : rel + ": " + what;
}

function filesIn(rel, ext) {
  if (!exists(rel)) return [];
  return fs.readdirSync(file(rel)).filter((name) => ext.some((e) => name.toLowerCase().endsWith(e)));
}

function git(argsList) {
  const out = spawnSync("git", argsList, { cwd: ROOT, encoding: "utf8" });
  return { ok: out.status === 0, text: (out.stdout || "").trim() };
}

function buildClient() {
  if (!exists("client/node_modules")) return "run npm install in client/ first";
  const out = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", ["run", "build"], {
    cwd: file("client"),
    encoding: "utf8",
    shell: process.platform === "win32"
  });
  if (out.status === 0) return true;
  const lines = ((out.stdout || "") + (out.stderr || "")).split("\n").filter((l) => /error/i.test(l));
  return "npm run build failed: " + (lines[0] || "see the error with npm run build in client/").trim();
}

// ---------- HTTP ----------
async function http(method, urlPath, options = {}) {
  const headers = Object.assign({}, options.headers || {});
  if (options.user) headers["x-user-id"] = options.user;
  if (options.token) headers.Authorization = "Bearer " + options.token;
  let body;
  if (options.raw !== undefined) {
    headers["Content-Type"] = "application/json";
    body = options.raw;
  } else if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }
  let response;
  try {
    response = await fetch((options.base || API) + urlPath, { method, headers, body });
  } catch (error) {
    const down = new Error("Can't reach " + (options.base || API));
    down.serverDown = true;
    throw down;
  }
  const text = await response.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return { status: response.status, json, text, headers: response.headers };
}

const get = (p, o) => http("GET", p, o);
const post = (p, body, o = {}) => http("POST", p, Object.assign({ body }, o));
const put = (p, body, o = {}) => http("PUT", p, Object.assign({ body }, o));
const del = (p, o) => http("DELETE", p, o);

function expectStatus(reply, wanted) {
  const list = Array.isArray(wanted) ? wanted : [wanted];
  if (list.includes(reply.status)) return true;
  const missing = reply.text && reply.text.match(/Cannot (GET|POST|PUT|DELETE) ([^<\s]+)/);
  if (reply.status === 404 && missing) return "the route " + missing[1] + " " + missing[2] + " doesn't exist yet";
  const msg = reply.json && reply.json.message ? " (" + reply.json.message + ")" : "";
  return "expected " + list.join(" or ") + ", got " + reply.status + msg;
}

function listOf(reply) {
  if (Array.isArray(reply.json)) return reply.json;
  if (reply.json && Array.isArray(reply.json.posts)) return reply.json.posts;
  if (reply.json && Array.isArray(reply.json.users)) return reply.json.users;
  if (reply.json && Array.isArray(reply.json.reports)) return reply.json.reports;
  return null;
}

function expectCount(reply, n) {
  if (reply.status !== 200) return expectStatus(reply, 200);
  const list = listOf(reply);
  if (!list) return "expected a list, got " + reply.text.slice(0, 80);
  return list.length === n ? true : "expected " + n + ", got " + list.length;
}

async function serverUp() {
  try {
    const reply = await get("/api/health");
    return reply.status === 200;
  } catch {
    return false;
  }
}

const SAMPLE_TEXT = "Anyone up for a DSA study group on Saturday? 📚";
const longText = (n) => "a".repeat(n);

// A squad of 2 fills the "Squad of 2" table in docs/team-and-features.md.
// For them, Trending, reporting and the vibe check are optional, and the moderator's hide route is required.
function isPair() {
  const rows = read("docs/team-and-features.md").split("\n").filter((l) => /^\| Student [12]/.test(l));
  return rows.length === 2 && rows.every((l) => (l.split("|")[2] || "").trim() !== "");
}

function skipped(owner, label, why) {
  console.log("  " + grey("– [" + owner + "] " + label + " (" + why + ")"));
}

// Trio-only checks (Trending, reports, vibe check): optional for a squad of 2.
async function trioCheck(owner, label, fn) {
  if (isPair()) return skipped(owner, label, "optional for a squad of 2");
  return check(owner, label, fn);
}

// Pair-only checks (the moderator's hide route).
async function pairCheck(owner, label, fn) {
  if (!isPair()) return skipped(owner, label, "only for a squad of 2");
  return check(owner, label, fn);
}

async function login(email, password) {
  const reply = await post("/api/auth/login", { email, password });
  return reply.json && reply.json.token ? reply.json.token : null;
}

const idOf = (p) => p && (p._id || p.id);
const hasEmail = (text) => /"email"\s*:/.test(text) || /@campusvibe\.test/.test(text);

// =====================================================================
// The weeks
// =====================================================================
const WEEKS = {};

const MEERA = "meera.codes";

// ---------- Week 0: setup ----------
WEEKS[0] = {
  title: "Setup",
  start: "your cloned squad repo, opened in VS Code",
  async run() {
    section("Your laptop");
    await check("all", "Node.js 22 or newer", () => {
      const major = Number(process.versions.node.split(".")[0]);
      return major >= 22 ? true : "you have Node " + process.versions.node + ": install Node 22 LTS from nodejs.org";
    });
    await check("all", "Git is installed", () => (git(["--version"]).ok ? true : "install Git from git-scm.com"));
    byEye("Optional until Week 4: if Node.js isn't installed yet, use the browser checks in each week's README");

    section("Your squad repo");
    await check("all", "This folder is a Git repo with a GitHub remote", () => {
      const g = git(["remote", "get-url", "origin"]);
      return g.ok && g.text ? true : "clone your squad repo from GitHub (don't download the zip)";
    });
    await check("all", "The repo is named like wad-a02-campusvibe", () => {
      const g = git(["remote", "get-url", "origin"]);
      return /wad-[a-z]\d{2}-campusvibe(\.git)?$/i.test(g.text) ? true : "the repo is " + (g.text || "unknown") + ": rename it on GitHub to your squad name";
    });
    await check("all", "docs/team-and-features.md has your squad and names", () => {
      const doc = read("docs/team-and-features.md");
      if (/\*\*Squad ID:\*\*\s*_+/.test(doc)) return "fill in Section, Squad ID and repo name";
      if (isPair()) return true;
      const rows = doc.split("\n").filter((l) => /^\| F[123] ·/.test(l));
      const empty = rows.filter((l) => l.split("|")[2].trim() === "");
      return empty.length ? "add the owner's name for " + empty.map((l) => l.split("|")[1].trim()).join(", ") + " (or fill the Squad of 2 table)" : true;
    });
    byEye("GitHub → Settings → Collaborators: your teammates and bhapra are invited");
  }
};


async function profileCounts(handle, options) {
  const r = await get("/api/users/" + handle, options);
  if (r.status !== 200) return { error: expectStatus(r, 200) };
  const { posts, followers, following } = r.json || {};
  return { posts, followers, following, text: r.text };
}

// ---------- Week 1 ----------
WEEKS[1] = {
  title: "Four responsive pages",
  start: "your four pages in web/",
  async run() {
    section("Home page (together)");
    await check("all", "A welcome banner with Sign up and Log in buttons", () => {
      const html = code("web/index.html");
      if (!/Sign up/i.test(html)) return "add a Sign up button";
      return /Log in/i.test(html) ? true : "add a Log in button";
    });
    await check("all", "Every page links to all four pages", () => {
      const pages = ["index.html", "feed.html", "discover.html", "new-post.html"];
      for (const page of pages) {
        const html = code("web/" + page);
        if (!html) return "missing web/" + page;
        const missing = pages.filter((p) => !html.includes('href="' + p + '"'));
        if (missing.length) return page + " has no link to " + missing.join(", ");
      }
      return true;
    });

    section("F1 · Profiles · discover.html");
    await check("F1", "A search box with a label", () => {
      const html = code("web/discover.html");
      if (!/<input[^>]*(type="search"|type="text")/i.test(html)) return "add a search <input>";
      return /<label/i.test(html) ? true : "give the search box a <label>";
    });
    await check("F1", "A row of interest chips", () =>
      count(code("web/discover.html"), /class="[^"]*chip/) >= 6 ? true : "add at least 6 interest chips (class=\"chip\")");
    await check("F1", "8 person cards, each with a Follow button", () => {
      const html = code("web/discover.html");
      const handles = count(html, /@[a-z][a-z0-9.]{2,}/);
      if (handles < 8) return "found " + handles + " @handles, need 8 people";
      const follows = count(html, />\s*Follow\s*</);
      return follows >= 8 ? true : "found " + follows + " Follow buttons, need 8";
    });
    await check("F1", "CSS Grid with a media query (4 per row on a laptop)", () => {
      const css = code("web/css/style.css") + code("web/discover.html");
      if (!/display\s*:\s*grid/i.test(css)) return "use display: grid for the person cards";
      if (!/@media/i.test(css)) return "add a @media rule for the laptop layout";
      return /repeat\(\s*4|1fr\s+1fr\s+1fr\s+1fr/i.test(css) ? true : "make 4 columns on a laptop";
    });
    await check("F1", "Flexbox for the chips row", () =>
      /display\s*:\s*flex|class="[^"]*d-flex/i.test(code("web/css/style.css") + code("web/discover.html"))
        ? true
        : "use Flexbox (display: flex or Bootstrap d-flex) for the chips");

    section("F2 · Posts · new-post.html");
    await check("F2", "A composer: a labelled text box and 0 / 280", () => {
      const html = code("web/new-post.html");
      if (!/<textarea/i.test(html)) return "add a <textarea> for the post";
      if (!/<label/i.test(html)) return "give the text box a <label>";
      return /0\s*\/\s*280/.test(html) ? true : 'add the counter "0 / 280"';
    });
    await check("F2", "A Post button", () => (/>\s*Post\s*</.test(code("web/new-post.html")) ? true : "add a Post button"));
    await check("F2", "Latest on campus: 5 posts with a 🔥 count", () => {
      const n = count(code("web/new-post.html"), /Hype\s*·\s*\d/);
      return n >= 5 ? true : 'found ' + n + ' "Hype · N" counts, need 5 posts';
    });

    section("F3 · Feed · feed.html");
    await check("F3", "A Following tab", () => (/Following/.test(code("web/feed.html")) ? true : "add the Following tab"));
    await trioCheck("F3", "A 🔥 Trending tab", () => (/Trending/.test(code("web/feed.html")) ? true : "add the 🔥 Trending tab"));
    await check("F3", "5 post cards with 🔥 counts", () => {
      const hype = count(code("web/feed.html"), /Hype\s*·\s*\d/);
      return hype >= 5 ? true : "found " + hype + ' "Hype · N" counts, need 5 posts';
    });
    await trioCheck("F3", "⚑ Report on each post card", () =>
      count(code("web/feed.html"), /Report/) >= 5 ? true : "each post needs a ⚑ Report button");
    await check("F3", "A Load more button", () => (/Load more/i.test(code("web/feed.html")) ? true : "add a Load more button"));

    section("Check by eye (F12 → phone icon → width 360)");
    byEye("At 360 px nothing scrolls sideways and the navbar folds into ☰");
    byEye("Discover: 1 card per row on a phone, 4 on a laptop");
  }
};

// ---------- Week 2 ----------
function runSandbox(files) {
  const vm = require("vm");
  const store = {};
  const fake = new Proxy(function () {}, {
    get: (target, key) => (key === Symbol.toPrimitive ? () => "" : key === "length" ? 0 : fake),
    apply: () => fake,
    set: () => true,
    construct: () => fake
  });
  const sandbox = {
    console: { log() {}, error() {}, warn() {} },
    localStorage: {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; },
      clear: () => { for (const k of Object.keys(store)) delete store[k]; }
    },
    document: fake,
    window: fake,
    bootstrap: fake,
    alert() {},
    fetch: () => new Promise(() => {}),
    setTimeout() {},
    JSON,
    Math
  };
  vm.createContext(sandbox);
  for (const f of files) vm.runInContext(read(f), sandbox, { timeout: 2000 });
  return sandbox;
}

WEEKS[2] = {
  title: "Pages that respond",
  start: "the supplied data.js, helpers.js and me.js; clear localStorage first",
  async run() {
    section("Together");
    for (const [page, own] of [["discover.html", ["discover.js"]], ["new-post.html", ["hype.js", "new-post.js"]], ["feed.html", ["hype.js", "feed.js"]]]) {
      await check("all", page + " loads data.js, helpers.js, me.js and " + own.join(" + "), () => {
        const html = code("web/" + page);
        const missing = ["data.js", "helpers.js", "me.js"].concat(own).filter((f) => !html.includes('src="js/' + f + '"'));
        return missing.length ? 'add <script src="js/' + missing[0] + '"></script>' : true;
      });
    }

    section("F1 · Profiles · js/discover.js");
    await check("F1", "People are drawn with a loop and personCard", () => {
      const js = code("web/js/discover.js");
      if (!/personCard\s*\(/.test(js)) return "draw each person with the supplied personCard(user)";
      if (!/MODERATOR/.test(js)) return 'leave out the moderator (role "MODERATOR") and Meera (ME)';
      return /for\s*\(/.test(js) ? true : "use a for loop";
    });
    await check("F1", "Search reacts while typing", () =>
      /["']input["']|oninput/.test(code("web/js/discover.js") + code("web/discover.html")) ? true : 'listen for "input" on the search box');
    await check("F1", 'Follow is saved with saveList("following", …)', () =>
      /saveList\s*\(\s*["']following["']/.test(code("web/js/discover.js")) ? true : 'save follows with saveList("following", list)');

    section("F2 · Posts · js/new-post.js and js/hype.js");
    await check("F2", "s25 goes 🔥 6 → 7 → 6 (toggleHype and hypeCount)", () => {
      const box = runSandbox(["web/js/data.js", "web/js/helpers.js", "web/js/me.js", "web/js/hype.js"]);
      if (typeof box.toggleHype !== "function" || typeof box.hypeCount !== "function") return "write toggleHype(postId) and hypeCount(post) in hype.js";
      box.localStorage.clear();
      const s25 = box.POSTS.find((p) => p._id === "s25");
      const a = box.hypeCount(s25);
      box.toggleHype("s25");
      const b = box.hypeCount(s25);
      box.toggleHype("s25");
      const c = box.hypeCount(s25);
      return [a, b, c].join() === "6,7,6" ? true : "got " + [a, b, c].join(" → ");
    });
    await check("F2", "The counter updates on every key press, with 280 as the limit", () => {
      const js = code("web/js/new-post.js");
      if (!/["']input["']|oninput/.test(js + code("web/new-post.html"))) return 'listen for "input" on the text box';
      if (!/280|LIMIT/.test(js)) return "compare the length with 280";
      return /too-long/.test(js) && /disabled/.test(js) ? true : 'over 280: add the class "too-long" and disable the Post button';
    });
    await check("F2", "The 🔥 button grows a little (a CSS transition)", () =>
      /transition/.test(code("web/css/style.css")) && /\.on\b|classList/.test(code("web/js/hype.js") + code("web/js/new-post.js") + code("web/js/feed.js"))
        ? true
        : 'toggle the class "on" on the 🔥 button (the transition is in style.css)');
    await check("F2", "Post text is put in with textContent (safe)", () =>
      /textContent/.test(code("web/js/new-post.js") + code("web/js/feed.js")) ? true : "set each card's text with textContent, never innerHTML");

    section("F3 · Feed · js/feed.js");
    await check("F3", "Following: Meera's and her follows' posts, newest first", () => {
      const js = code("web/js/feed.js");
      if (!/POSTS/.test(js)) return "use POSTS from data.js";
      if (!/isFollowing|FOLLOWS|following/.test(js)) return "keep posts by ME and the people ME follows";
      return /length\s*-\s*1|\.reverse\s*\(/.test(js) ? true : "loop from the end of POSTS (newest first)";
    });
    await trioCheck("F3", "Trending uses the supplied topHyped(POSTS, 10)", () =>
      /topHyped\s*\(/.test(code("web/js/feed.js")) ? true : "draw topHyped(POSTS, 10)");
    await trioCheck("F3", "Report opens a Bootstrap modal with a collapse", () => {
      const text = code("web/js/feed.js") + code("web/feed.html");
      if (!/modal/i.test(text)) return "open a Bootstrap modal: Report this post?";
      return /collapse/.test(text) ? true : 'add a "Why?" section with collapse';
    });

    section("Check by eye (Live Server, localStorage cleared)");
    byEye('Discover shows 8 people; typing "ra" shows 2 (Rahul, Ananya); follow Farhan, refresh: still Following');
    byEye("281 characters turns the counter red and disables Post");
    byEye("Following: 14 posts, newest first; Trending starts with s21 (🔥 7)");
  }
};

// ---------- Week 3 ----------
WEEKS[3] = {
  title: "Modern JavaScript and live data",
  start: "the JSON files, opened with Live Server; clear localStorage",
  async run() {
    section("Together");
    await check("all", "Pages no longer load data.js (helpers.js and me.js stay)", () => {
      const using = ["discover.html", "new-post.html", "feed.html"].filter((p) => code("web/" + p).includes("js/data.js"));
      return using.length ? "remove data.js from " + using.join(", ") : true;
    });

    const modern = async (owner, rel) => {
      await check(owner, rel + " uses fetch with async/await", () => {
        const js = code(rel);
        if (!/fetch\s*\(/.test(js)) return "load the JSON with fetch";
        return /async[\s\S]*await/.test(js) ? true : "use async and await";
      });
      await check(owner, rel + " uses an arrow function, destructuring and a template literal", () => {
        const js = code(rel);
        if (!/=>/.test(js)) return "use an arrow function";
        if (!/(const|let|var)\s*[{[]|\(\s*\{[^)]*\}\s*\)\s*=>/.test(js)) return "use destructuring, e.g. const { name, handle } = user";
        return /`[^`]*\$\{/.test(js) ? true : "use a template literal with ${...}";
      });
    };

    section("F1 · Profiles");
    await modern("F1", "web/js/discover.js");
    await check("F1", "A loading spinner and a Try again button", () => {
      const text = code("web/js/discover.js") + code("web/discover.html");
      if (!/spinner/i.test(text)) return "show a spinner while loading";
      return /Try again/i.test(text) ? true : "show a Try again button when loading fails";
    });

    section("F2 · Posts");
    await modern("F2", "web/js/new-post.js");
    await check("F2", "A new post goes on top with spread", () =>
      /\[\s*\w+\s*,\s*\.\.\.\s*\w+\s*\]/.test(code("web/js/new-post.js")) ? true : "add it with [newPost, ...posts]");

    section("F3 · Feed");
    await modern("F3", "web/js/feed.js");
    await check("F3", "posts.json, then follows.json, each checked with response.ok", () => {
      const js = code("web/js/feed.js");
      if (!/posts\.json/.test(js) || !/follows\.json/.test(js)) return "fetch posts.json and follows.json";
      return count(js, /\.ok\b/) >= 2 ? true : "check response.ok after each fetch";
    });
    await check("F3", "A spinner and an error message", () =>
      /spinner/i.test(code("web/js/feed.js") + code("web/feed.html")) ? true : "show a spinner while loading");

    section("Check by eye");
    byEye("Rename posts.json: the error and Try again show (then rename it back!)");
    byEye("Meera's Following feed still has 14 posts; Trending still starts with s21");
  }
};

// ---------- Week 4 ----------
WEEKS[4] = {
  api: true,
  title: "My first API",
  start: "a freshly restarted server (the arrays reset): cd server, npm run dev",
  async run() {
    section("Together");
    await check("all", "GET /api/health answers ok", async () => {
      const r = await get("/api/health");
      return r.status === 200 && r.json && r.json.status === "ok" ? true : expectStatus(r, 200);
    });

    section("F1 · Profiles · routes/users.js");
    await check("F1", "GET /api/users gives 10 people, with no email", async () => {
      const r = await get("/api/users");
      const ok = expectCount(r, 10);
      if (ok !== true) return ok;
      return hasEmail(r.text) ? "a reply contains an email: send people through publicUser()" : true;
    });
    await check("F1", "Meera's profile: 2 posts · 2 followers · 4 following, no email", async () => {
      const c = await profileCounts(MEERA);
      if (c.error) return c.error;
      if (hasEmail(c.text)) return "the profile contains an email: use publicUser()";
      return c.posts === 2 && c.followers === 2 && c.following === 4 ? true : "got " + c.posts + " · " + c.followers + " · " + c.following;
    });
    await check("F1", "An unknown handle gives 404", async () => expectStatus(await get("/api/users/nobody"), 404));
    await check("F1", "PUT Meera's bio, then GET shows it", async () => {
      const bio = "Learning React. Will trade dosa for DSA help.";
      const r = await put("/api/users/" + MEERA + "?userId=u1", { bio });
      if (r.status !== 200) return expectStatus(r, 200);
      const again = await get("/api/users/" + MEERA);
      return again.json && again.json.bio === bio ? true : "the bio didn't change";
    });

    section("F3 · Feed · routes/feed.js");
    await check("F3", "Meera's feed (?userId=u1) has 14 posts, with authors", async () => {
      const r = await get("/api/feed?userId=u1");
      const ok = expectCount(r, 14);
      if (ok !== true) return ok;
      if (!r.json[0].author) return "send each post with its author: withAuthor(post, users)";
      return hasEmail(r.text) ? "an author contains an email: withAuthor uses publicUser for you" : true;
    });
    await check("F3", "The feed is newest first", async () => {
      const list = listOf(await get("/api/feed?userId=u1")) || [];
      const dates = list.map((p) => new Date(p.createdAt).getTime());
      return dates.length && dates.every((d, i) => i === 0 || dates[i - 1] >= d) ? true : "sort newest first";
    });
    await trioCheck("F3", "Trending starts with s21 (🔥 7)", async () => {
      const r = await get("/api/trending");
      const list = listOf(r);
      if (!list) return expectStatus(r, 200);
      return list.length === 10 && idOf(list[0]) === "s21" && list[0].hypeCount === 7 ? true : "expected 10 posts, s21 first with 7";
    });
    await trioCheck("F3", "Ananya (u3) reporting s37 again → 409", async () =>
      expectStatus(await post("/api/posts/s37/report?userId=u3", {}), 409));
    await trioCheck("F3", "Meera (u1) reporting s37 → 201", async () =>
      expectStatus(await post("/api/posts/s37/report?userId=u1", {}), 201));

    section("F2 · Posts · routes/posts.js");
    let created = null;
    await check("F2", "The sample post (?userId=u1) returns 201 as s41", async () => {
      const r = await post("/api/posts?userId=u1", { text: SAMPLE_TEXT });
      if (r.status !== 201) return expectStatus(r, 201);
      created = r.json;
      return created._id === "s41" && created.authorId === "u1" ? true : "got " + created._id + " by " + created.authorId;
    });
    await check("F2", "The new post starts with hypedBy [], hidden false", () =>
      created && Array.isArray(created.hypedBy) && created.hypedBy.length === 0 && created.hidden === false ? true : "set hypedBy: [], hypeCount: 0, hidden: false");
    await check("F2", "Empty text → 400; 281 characters → 400", async () => {
      const a = await post("/api/posts?userId=u1", { text: "" });
      if (a.status !== 400) return "empty: " + expectStatus(a, 400);
      return expectStatus(await post("/api/posts?userId=u1", { text: longText(281) }), 400);
    });
    await check("F2", "Meera's hype on s25 → 🔥 7", async () => {
      const r = await post("/api/posts/s25/hype?userId=u1", {});
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.hypeCount === 7 ? true : "got " + r.json.hypeCount;
    });
    await check("F2", "Sending the same hype again → still 7", async () => {
      const r = await post("/api/posts/s25/hype?userId=u1", {});
      return r.json && r.json.hypeCount === 7 ? true : "got " + (r.json && r.json.hypeCount) + ": add the id only if it isn't in hypedBy";
    });
    await check("F2", "DELETE /api/posts/s41 removes it", async () => {
      const r = await del("/api/posts/s41?userId=u1");
      if (![200, 204].includes(r.status)) return expectStatus(r, [200, 204]);
      const feed = listOf(await get("/api/feed?userId=u1")) || [];
      return feed.some((p) => idOf(p) === "s41") ? "s41 is still in Meera's feed" : true;
    });

    section("Swagger and Postman");
    await check("all", "Swagger lists the 9 endpoints", () => {
      delete require.cache[file("server/docs/openapi.js")];
      const spec = require(file("server/docs/openapi.js"));
      let n = 0;
      for (const [p, ops] of Object.entries(spec.paths || {})) {
        if (p === "/api/health") continue;
        n += Object.keys(ops).filter((m) => ["get", "post", "put", "delete"].includes(m)).length;
      }
      return n >= 9 ? true : "server/docs/openapi.js describes " + n + " of 9 endpoints";
    });
    await check("all", "Postman collections are saved in postman/", () =>
      filesIn("postman", [".json"]).length >= 1 ? true : "export your Postman collection into postman/ (one each)");
  }
};

// ---------- Week 5 ----------
WEEKS[5] = {
  api: true,
  title: "An API that checks every request",
  start: "a freshly restarted server; headers x-user-id u1 (Meera), u3 (Ananya), u9 (moderator)",
  async run() {
    section("Together · demoAuth and requireModerator");
    await check("all", "The feed with no x-user-id header → 401", async () => expectStatus(await get("/api/feed"), 401));
    await check("all", "An unknown user (u99) → 401", async () => expectStatus(await get("/api/feed", { user: "u99" }), 401));
    await check("all", "/api/health stays public", async () => expectStatus(await get("/api/health"), 200));

    section("F1 · Profiles · validateProfile and follow");
    await check("F1", "Meera editing Ananya's profile → 403", async () =>
      expectStatus(await put("/api/users/ananya.r", { bio: "Hacked!" }, { user: "u1" }), 403));
    await check("F1", "A 121-character bio → 400", async () =>
      expectStatus(await put("/api/users/" + MEERA, { bio: longText(121) }, { user: "u1" }), 400));
    await check("F1", "4 interests → 400; an interest not on the list → 400", async () => {
      const a = await put("/api/users/" + MEERA, { interests: ["CODING", "MUSIC", "ART", "BOOKS"] }, { user: "u1" });
      if (a.status !== 400) return "4 interests: " + expectStatus(a, 400);
      return expectStatus(await put("/api/users/" + MEERA, { interests: ["SLEEPING"] }, { user: "u1" }), 400);
    });
    await check("F1", "Meera following herself → 400", async () =>
      expectStatus(await post("/api/users/" + MEERA + "/follow", {}, { user: "u1" }), 400));
    await check("F1", "Following Rahul twice → 200, still 4 following", async () => {
      const r = await post("/api/users/rahul.dev/follow", {}, { user: "u1" });
      if (r.status !== 200) return expectStatus(r, 200);
      const c = await profileCounts(MEERA, { user: "u1" });
      return c.following === 4 ? true : "Meera now follows " + c.following + ": following twice must change nothing";
    });
    await check("F1", "Follow Farhan → 5; unfollow → 4", async () => {
      const a = await post("/api/users/farhan.clicks/follow", {}, { user: "u1" });
      if (![200, 201].includes(a.status)) return "follow: " + expectStatus(a, [200, 201]);
      const mid = (await profileCounts(MEERA, { user: "u1" })).following;
      const b = await del("/api/users/farhan.clicks/follow", { user: "u1" });
      if (![200, 204].includes(b.status)) return "unfollow: " + expectStatus(b, [200, 204]);
      const end = (await profileCounts(MEERA, { user: "u1" })).following;
      return mid === 5 && end === 4 ? true : "following went " + mid + " → " + end + ", expected 5 → 4";
    });

    section("F3 · Feed · logger and the moderator");
    await check("F3", "The feed uses req.user: Meera sees 14", async () => expectCount(await get("/api/feed", { user: "u1" }), 14));
    await trioCheck("F3", "Meera opening /api/reports → 403", async () => expectStatus(await get("/api/reports", { user: "u1" }), 403));
    await trioCheck("F3", "The moderator sees 2 open reports", async () => expectCount(await get("/api/reports", { user: "u9" }), 2));
    await trioCheck("F3", "The moderator keeps r1 → KEPT", async () => {
      const r = await put("/api/reports/r1", { action: "KEEP" }, { user: "u9" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json && r.json.status === "KEPT" ? true : "the report's status should become KEPT";
    });
    await pairCheck("F2", "Meera hiding s40 → 403 (PUT /api/posts/:id/hide)", async () =>
      expectStatus(await put("/api/posts/s40/hide", {}, { user: "u1" }), 403));
    await pairCheck("F2", "The moderator hiding s40 → 200", async () =>
      expectStatus(await put("/api/posts/s40/hide", {}, { user: "u9" }), 200));
    await check("F3", "logger runs first in server.js", () => has("server/server.js", /middleware\/logger/, "uncomment the logger line"));
    byEye("Every request prints one line in the server terminal: time, method, address");

    section("F2 · Posts · validatePost, owner check, errorHandler");
    await check("F2", "Text 123 (a number) → 400", async () => expectStatus(await post("/api/posts", { text: 123 }, { user: "u1" }), 400));
    await check("F2", "281 characters → 400; only spaces → 400", async () => {
      const a = await post("/api/posts", { text: longText(281) }, { user: "u1" });
      if (a.status !== 400) return "281: " + expectStatus(a, 400);
      return expectStatus(await post("/api/posts", { text: "   " }, { user: "u1" }), 400);
    });
    await check("F2", "The author comes from req.user, not the body", async () => {
      const r = await post("/api/posts", { text: SAMPLE_TEXT, authorId: "u2" }, { user: "u1" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.authorId === "u1" ? true : "the post belongs to " + r.json.authorId + ", should be u1";
    });
    await check("F2", "Meera deleting Rahul's s25 → 403", async () => expectStatus(await del("/api/posts/s25", { user: "u1" }), 403));
    await check("F2", "Broken JSON gets a JSON reply, not an HTML page", async () => {
      const r = await http("POST", "/api/posts", { raw: "{ broken", user: "u1" });
      const type = r.headers.get("content-type") || "";
      return type.includes("application/json") ? true : "got " + type + " — switch on errorHandler (last, in server.js)";
    });
  }
};

// ---------- Week 6 ----------
function loadEnv() {
  const env = {};
  for (const line of read("server/.env").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

async function rejects(promiseFn) {
  try {
    await promiseFn();
    return false;
  } catch {
    return true;
  }
}

function declaresIndex(M, fields, unique) {
  const declared = M.schema.indexes().map(([key, opts]) => ({ key, unique: Boolean(opts && opts.unique) }));
  for (const [p, type] of Object.entries(M.schema.paths)) {
    if (type.options && type.options.unique) declared.push({ key: { [p]: 1 }, unique: true });
  }
  return declared.some((i) => {
    const same = Object.keys(i.key).join() === Object.keys(fields).join() && Object.keys(fields).every((f) => i.key[f] === fields[f]);
    return same && (!unique || i.unique);
  });
}

WEEKS[6] = {
  title: "A real database",
  start: "MongoDB running, server/.env copied from .env.example, then npm run seed (in server/)",
  async run() {
    section("Together · before you start");
    const ready = { env: Boolean(loadEnv().MONGODB_URI), mongoose: exists("server/node_modules/mongoose") };
    await check("all", "server/.env exists with MONGODB_URI", () =>
      ready.env ? true : "copy server/.env.example to server/.env (VS Code: right-click → Copy, Paste, rename to .env)");
    await check("all", "Mongoose is installed", () => (ready.mongoose ? true : "open a terminal in server/ and run npm install"));
    if (!ready.mongoose) return;

    const mongoose = require(file("server/node_modules/mongoose"));
    const models = {};
    const modelError = {};
    for (const name of ["User", "Post", "Follow", "Report"]) {
      try {
        models[name] = require(file("server/models/" + name + ".js"));
      } catch (error) {
        modelError[name] = "server/models/" + name + ".js won't load: " + error.message.split("\n")[0];
      }
    }
    const { User, Post, Follow } = models;
    const need = (name) => (models[name] ? null : modelError[name]);
    const missingFields = (M, fields) => fields.filter((f) => !M.schema.path(f));

    section("Part 1 · your schemas (no database needed)");
    const goodUser = { _id: "uX", name: "Test", handle: "test.x", email: "x@campusvibe.test", role: "STUDENT", branch: "CSE", year: 2 };
    await check("F1", "User: has every field, and a correct user passes", async () => {
      if (need("User")) return need("User");
      const missing = missingFields(User, ["name", "handle", "email", "role", "branch", "year", "bio", "interests", "avatar", "colour"]);
      if (missing.length) return "add these fields to the schema: " + missing.join(", ");
      try {
        await new User(goodUser).validate();
        return true;
      } catch (error) {
        return "a correct user was refused: " + error.message;
      }
    });
    await check("F1", 'User: role "BOSS" fails', async () =>
      need("User") || ((await rejects(() => new User({ ...goodUser, role: "BOSS" }).validate())) ? true : 'add enum: ["STUDENT", "MODERATOR"] to role'));
    await check("F1", "User: unique handle and unique email", () => {
      if (need("User")) return need("User");
      if (!declaresIndex(User, { handle: 1 }, true)) return "add unique: true to handle";
      return declaresIndex(User, { email: 1 }, true) ? true : "add unique: true to email";
    });

    const goodPost = { _id: "sX", authorId: "u1", text: "Hello campus" };
    await check("F2", "Post: has every field, and a correct post passes", async () => {
      if (need("Post")) return need("Post");
      const missing = missingFields(Post, ["authorId", "text", "hypedBy", "hypeCount", "hidden"]);
      if (missing.length) return "add these fields to the schema: " + missing.join(", ");
      try {
        await new Post(goodPost).validate();
        return true;
      } catch (error) {
        return "a correct post was refused: " + error.message;
      }
    });
    await check("F2", "Post: 281 characters fails; empty text fails", async () => {
      if (need("Post")) return need("Post");
      if (!(await rejects(() => new Post({ ...goodPost, text: longText(281) }).validate()))) return "281 characters were accepted: add maxlength: 280";
      return (await rejects(() => new Post({ ...goodPost, text: "" }).validate())) ? true : "empty text was accepted: add required: true";
    });
    await check("F2", "Post: indexes on { authorId, createdAt } and { hypeCount }", () => {
      if (need("Post")) return need("Post");
      if (!declaresIndex(Post, { authorId: 1, createdAt: -1 })) return "add postSchema.index({ authorId: 1, createdAt: -1 })";
      return declaresIndex(Post, { hypeCount: -1 }) ? true : "add postSchema.index({ hypeCount: -1 })";
    });

    await check("F3", "Follow and Report models load (supplied: don't change them)", () => need("Follow") || need("Report") || true);

    await check("F1", "scripts/try-users.js exists", () => needFile("server/scripts/try-users.js"));
    await check("F2", "scripts/try-posts.js exists", () => needFile("server/scripts/try-posts.js"));
    await check("F3", "scripts/try-follows.js exists", () => needFile("server/scripts/try-follows.js"));

    section("Part 2 · your database (MongoDB must be running)");
    if (!ready.env) {
      result("all", "Connect to MongoDB", false, "first create server/.env (see above)");
      return;
    }
    try {
      await mongoose.connect(loadEnv().MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
    } catch (error) {
      result("all", "Connect to MongoDB at " + loadEnv().MONGODB_URI, false,
        "MongoDB isn't answering. Windows: press Win, type Services, find MongoDB Server, click Start. Then check Compass can connect, and run this again.");
      return;
    }
    result("all", "Connect to MongoDB", true);

    const countOf = async (name, n, gap) => {
      if (need(name)) return need(name);
      const c = await models[name].countDocuments();
      if (c === n) return true;
      return c === 0
        ? "the collection is empty: fill " + gap + " in seed/seed.js, then run npm run seed in server/"
        : "found " + c + ", expected " + n + ": run npm run seed again (it empties and reloads)";
    };
    const realIndex = async (name, fields, unique) => {
      if (need(name)) return need(name);
      let list;
      try {
        list = await models[name].collection.indexes();
      } catch {
        return "no " + models[name].collection.name + " collection yet: run npm run seed";
      }
      const found = list.some((i) => Object.keys(fields).every((f) => i.key[f] === fields[f]) && Object.keys(i.key).length === Object.keys(fields).length && (!unique || i.unique));
      return found ? true : "the index isn't in the database yet: run npm run seed again (Compass → Indexes shows them)";
    };

    await check("F1", "10 users in the database", () => countOf("User", 10, "GAP 1"));
    await check("F2", "40 posts in the database", () => countOf("Post", 40, "GAP 2"));
    await check("F3", "22 follows in the database", () => countOf("Follow", 22, "GAP 3"));
    await trioCheck("F3", "2 reports in the database", () => countOf("Report", 2, "GAP 4"));
    await check("F1", "The handle index is in the database (unique)", () => realIndex("User", { handle: 1 }, true));
    await check("F2", "The Trending index is in the database", () => realIndex("Post", { hypeCount: -1 }));
    await check("F3", "The follow-once index is in the database", () => realIndex("Follow", { followerId: 1, followingId: 1 }, true));
    await check("F1", "A second @meera.codes is refused", async () => {
      if (need("User")) return need("User");
      if ((await User.countDocuments()) === 0) return "needs the seeded users first: run npm run seed";
      try {
        await User.create({ ...goodUser, _id: "uCheck", handle: MEERA, email: "copy@campusvibe.test" });
        await User.deleteOne({ _id: "uCheck" });
        return "a duplicate handle was saved: add unique: true to handle, then npm run seed";
      } catch {
        return true;
      }
    });
    await check("F3", "Meera following Rahul a second time is refused", async () => {
      if (need("Follow")) return need("Follow");
      if ((await Follow.countDocuments()) === 0) return "needs the seeded follows first: run npm run seed";
      try {
        const extra = await Follow.create({ followerId: "u1", followingId: "u2" });
        await Follow.deleteOne({ _id: extra._id });
        return "a duplicate follow was saved: run npm run seed so the supplied unique index is built";
      } catch {
        return true;
      }
    });

    await mongoose.disconnect();
    byEye("Run npm run seed twice: still Users 10 · Posts 40 · Follows 22 · Reports 2");
    byEye("Each try-script prints its four steps: node scripts/try-posts.js (and so on)");
  }
};

// ---------- Week 7 ----------
WEEKS[7] = {
  api: true,
  title: "API meets database",
  start: "npm run seed, then a running server",
  async run() {
    section("Together");
    await check("all", "server.js connects to MongoDB", () => has("server/server.js", /connectDB\s*\(/, "uncomment the connectDB line"));
    await check("all", "Routes use the models, not the arrays", () => {
      const using = ["users", "posts", "feed", "reports"].filter((r) => /require\(["']\.\.\/data\//.test(code("server/routes/" + r + ".js")));
      return using.length ? "still using arrays in routes/" + using.join(".js, routes/") + ".js" : true;
    });
    await check("all", "demoAuth finds users in MongoDB", () => has("server/middleware/demoAuth.js", /findById|findOne/, "use User.findById"));

    section("F1 · Profiles");
    await check("F1", "Meera's profile: 2 · 2 · 4, and no email", async () => {
      const c = await profileCounts(MEERA, { user: "u1" });
      if (c.error) return c.error;
      if (hasEmail(c.text)) return "the profile contains an email: use publicUser()";
      return c.posts === 2 && c.followers === 2 && c.following === 4 ? true : "got " + c.posts + " · " + c.followers + " · " + c.following;
    });
    await check("F1", "Following Rahul twice → still 4 following", async () => {
      const r = await post("/api/users/rahul.dev/follow", {}, { user: "u1" });
      if (r.status !== 200) return expectStatus(r, 200);
      return (await profileCounts(MEERA, { user: "u1" })).following === 4 ? true : "following twice must change nothing";
    });
    await check("F1", "Follow Farhan → 5, unfollow → 4 (in MongoDB)", async () => {
      await post("/api/users/farhan.clicks/follow", {}, { user: "u1" });
      const mid = (await profileCounts(MEERA, { user: "u1" })).following;
      await del("/api/users/farhan.clicks/follow", { user: "u1" });
      const end = (await profileCounts(MEERA, { user: "u1" })).following;
      return mid === 5 && end === 4 ? true : "following went " + mid + " → " + end;
    });
    await check("F1", "No people reply contains an email", async () => {
      const r = await get("/api/users", { user: "u1" });
      return hasEmail(r.text) ? "GET /api/users contains an email" : expectStatus(r, 200);
    });

    section("F3 · Feed");
    await check("F3", "Meera's feed: 14 posts, newest first", async () => {
      const r = await get("/api/feed", { user: "u1" });
      const ok = expectCount(r, 14);
      if (ok !== true) return ok;
      const dates = r.json.map((p) => new Date(p.createdAt).getTime());
      return dates.every((d, i) => i === 0 || dates[i - 1] >= d) ? true : "sort with { createdAt: -1 }";
    });
    await trioCheck("F3", "Trending starts with s21", async () => {
      const list = listOf(await get("/api/trending", { user: "u1" })) || [];
      return idOf(list[0]) === "s21" ? true : "sort visible posts with { hypeCount: -1 } and limit(10)";
    });

    section("F2 · Posts");
    await check("F2", "A new post gets the next id, s41", async () => {
      const r = await post("/api/posts", { text: SAMPLE_TEXT }, { user: "u1" });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json._id === "s41" ? true : "expected s41, got " + r.json._id + " (run npm run seed first)";
    });
    await check("F2", "Meera hyping s25 → 7; again → still 7", async () => {
      const a = await post("/api/posts/s25/hype", {}, { user: "u1" });
      if (a.status !== 200) return expectStatus(a, 200);
      const b = await post("/api/posts/s25/hype", {}, { user: "u1" });
      return a.json.hypeCount === 7 && b.json && b.json.hypeCount === 7 ? true : "got " + a.json.hypeCount + " then " + (b.json && b.json.hypeCount) + ": use the supplied hypePost";
    });
    await check("F2", "Unhype (DELETE …/hype) → 6", async () => {
      const r = await del("/api/posts/s25/hype", { user: "u1" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json.hypeCount === 6 ? true : "got " + r.json.hypeCount + ": use the supplied unhypePost";
    });
    await check("F2", "Meera deleting Rahul's s25 → 403; her own s41 → deleted", async () => {
      const a = await del("/api/posts/s25", { user: "u1" });
      if (a.status !== 403) return "s25: " + expectStatus(a, 403);
      const b = await del("/api/posts/s41", { user: "u1" });
      return [200, 204].includes(b.status) ? true : "s41: " + expectStatus(b, [200, 204]);
    });

    section("Hiding a post (F3 for a squad of 3, F2 for a squad of 2)");
    await trioCheck("F3", "The moderator hides s40 through its report → HIDDEN", async () => {
      const r = await put("/api/reports/r2", { action: "HIDE" }, { user: "u9" });
      if (r.status !== 200) return expectStatus(r, 200);
      return r.json && r.json.status === "HIDDEN" ? true : "the report's status should become HIDDEN";
    });
    await pairCheck("F2", "The moderator hides s40 (PUT /api/posts/s40/hide)", async () =>
      expectStatus(await put("/api/posts/s40/hide", {}, { user: "u9" }), 200));
    await check("all", "s40 is gone from @free.deals4u's profile (posts: 1)", async () => {
      const c = await profileCounts("free.deals4u", { user: "u1" });
      if (c.error) return c.error;
      return c.posts === 1 ? true : "the profile counts " + c.posts + " posts: count only hidden: false";
    });
    byEye("Restart the server: your follows, hypes and the hidden s40 are all still there");
  }
};

// ---------- Week 8 ----------
WEEKS[8] = {
  title: "Hello, React",
  start: "the supplied client/ app (npm install in client/ first)",
  async run() {
    section("Together");
    await check("all", "The React app builds", () => buildClient());

    section("F1 · Profiles");
    await check("F1", "PersonCard shows a person from its props, with interest chips", () => {
      const js = code("client/src/components/PersonCard.jsx");
      if (!/props\.user|\{\s*user\s*\}/.test(js)) return "read the person from props";
      return /interests\.map\s*\(/.test(js) ? true : "show user.interests with .map";
    });
    await check("F1", "DiscoverPage loads users.json in useEffect, without Meera and the moderator", () => {
      const js = code("client/src/pages/DiscoverPage.jsx");
      if (!/useEffect/.test(js) || !/fetch\s*\(|getUsers\s*\(/.test(js)) return 'fetch("/data/users.json") inside useEffect';
      return /MODERATOR/.test(js) && /u1/.test(js) ? true : 'leave out "u1" and role "MODERATOR"';
    });
    await check("F1", "Search text and interest filter the cards", () => {
      const js = code("client/src/pages/DiscoverPage.jsx");
      if (/const shown\s*=\s*people\s*;/.test(js)) return "filter people by searchText and interest";
      return /\.filter\s*\(/.test(js) ? true : "use .filter";
    });

    section("F2 · Posts");
    await check("F2", "PostCard: 🔥 adds 1 while hyped", () => {
      const js = code("client/src/components/PostCard.jsx");
      return /const count\s*=\s*post\.hypeCount\s*;/.test(js) ? "count is always post.hypeCount: add 1 when hyped" : true;
    });
    await check("F2", "Composer: red over 280 and Post disabled", () => {
      const js = code("client/src/components/Composer.jsx");
      if (/const tooLong\s*=\s*false\s*;/.test(js)) return "tooLong is always false: compare text.length with LIMIT";
      return /disabled=\{/.test(js) ? true : "disable Post when tooLong or empty";
    });
    await check("F2", "NewPostPage adds the new post to the list in state", () => {
      const js = code("client/src/pages/NewPostPage.jsx");
      if (!/setPosts\s*\(\s*\[/.test(js)) return "in addPost, call setPosts([...posts, newPost])";
      return /const latest\s*=\s*\[\s*\]\s*;/.test(js) ? "latest is still empty: take the last 5, newest first" : true;
    });

    section("F3 · Feed");
    await check("F3", "FeedPage loads posts and follows in useEffect", () =>
      /follows\.json/.test(code("client/src/pages/FeedPage.jsx")) || /getFeed\s*\(/.test(code("client/src/pages/FeedPage.jsx")) ? true : "fetch /data/posts.json and /data/follows.json");
    await check("F3", "Following is worked out (14 posts)", () =>
      /const following\s*=\s*\[\s*\]\s*;/.test(code("client/src/pages/FeedPage.jsx")) ? "following is still empty: Meera's and her follows' posts, newest first" : true);
    await check("F3", "FeedPage reuses F2's PostCard", () => has("client/src/pages/FeedPage.jsx", /<PostCard/, "draw each post with <PostCard />"));
    await trioCheck("F3", "FeedTabs has the 🔥 Trending tab, and trending is worked out", () => {
      if (!/Trending/.test(code("client/src/components/FeedTabs.jsx"))) return "add the Trending tab";
      return /const trending\s*=\s*\[\s*\]\s*;/.test(code("client/src/pages/FeedPage.jsx")) ? "trending is still empty" : true;
    });

    section("All");
    await check("all", "Every list item has a key", () => {
      const missing = [];
      const walk = (d) => {
        for (const name of fs.readdirSync(d)) {
          const p = path.join(d, name);
          if (fs.statSync(p).isDirectory()) walk(p);
          else if (name.endsWith(".jsx")) {
            const parts = code(path.relative(ROOT, p)).split(/\.map\s*\(/).slice(1);
            // only maps that draw JSX need a key: .map((x) => <…> or .map((x) => (<…>
            const drawsJsx = (part) => /^[^)]*\)\s*=>\s*\(?\s*</.test(part.slice(0, 160));
            if (parts.some((part) => drawsJsx(part) && !/key=\{/.test(part.slice(0, 400)))) missing.push(name);
          }
        }
      };
      walk(file("client/src"));
      return missing.length ? "add key={...} in " + missing.join(", ") : true;
    });
    byEye("localhost:5173: 🏸 Badminton shows 3 people; s25 goes 🔥 6 → 7 → 6; Trending starts with s21; no console warnings");
  }
};

// ---------- Week 9 ----------
WEEKS[9] = {
  title: "Profiles, addresses and “who am I?”",
  start: "the client app",
  async run() {
    section("Together");
    await check("all", "react-router-dom is installed", () =>
      /react-router-dom/.test(read("client/package.json")) ? true : "npm install react-router-dom in client/");
    await check("all", "App.jsx has the routes and a Layout with <Outlet />", () => {
      const js = code("client/src/App.jsx");
      if (!/<Routes/.test(js)) return "write <Routes> in App.jsx";
      if (!/u\/:handle/.test(js)) return 'add the route "u/:handle"';
      return /<Outlet/.test(js + code("client/src/components/Layout.jsx")) ? true : "add a Layout with <Outlet />";
    });
    await check("all", "The React app builds", () => buildClient());

    section("F1 · Profiles");
    await check("F1", "ProfilePage reads the handle with useParams", () => has("client/src/pages/ProfilePage.jsx", /useParams\s*\(/, "use useParams()"));
    await check("F1", 'ProfilePage shows "No one with that handle"', () =>
      has("client/src/pages/ProfilePage.jsx", /No one with that handle/, 'show "No one with that handle"'));
    await check("F1", "ProfilePage shows the posts with F2's PostCard", () => has("client/src/pages/ProfilePage.jsx", /<PostCard/, "draw the posts with <PostCard />"));
    await check("F1", "Names link to /u/handle", () =>
      /to=\{?\s*["'`]\/u\//.test(code("client/src/components/PersonCard.jsx") + code("client/src/components/PostCard.jsx")) ? true : 'link names with <Link to={"/u/" + handle}>');

    section("F2 · Posts");
    await check("F2", "MeContext wraps the app", () =>
      /<MeProvider/.test(code("client/src/main.jsx") + code("client/src/App.jsx")) ? true : "wrap <App /> in <MeProvider> in main.jsx");
    await check("F2", 'The Navbar has a "Viewing as" picker that calls setMe', () => {
      const js = code("client/src/components/Navbar.jsx");
      if (!/useMe\s*\(/.test(js)) return "read useMe() in the Navbar";
      return /setMe\s*\(/.test(js) ? true : "the picker calls setMe(...)";
    });
    await check("F2", "The composer and 🔥 read me instead of a fixed id", () =>
      /useMe\s*\(/.test(code("client/src/components/Composer.jsx") + code("client/src/components/PostCard.jsx") + code("client/src/pages/NewPostPage.jsx"))
        ? true
        : "use const { me } = useMe() in the Composer / PostCard / NewPostPage");

    section("F3 · Feed");
    await check("F3", "ModLayout has a sidebar and <Outlet />", () => has("client/src/pages/ModLayout.jsx", /<Outlet/, "add <Outlet />"));
    await check("F3", "/mod/reports is a nested route", () => {
      const js = code("client/src/App.jsx");
      const start = js.search(/path=["']mod["']/);
      const inside = start === -1 ? "" : js.slice(start, js.indexOf("</Route>", start));
      return /path=["']reports["']/.test(inside) ? true : 'nest <Route path="reports" element={<ReportsPage />} /> inside <Route path="mod">';
    });
    await trioCheck("F3", "ReportsPage shows a table with Hide and Keep", () => {
      const js = code("client/src/pages/ReportsPage.jsx");
      if (!/<table/.test(js)) return "show the reports in a <table>";
      return /Hide/.test(js) && /Keep/.test(js) ? true : "add Hide and Keep buttons";
    });
    byEye("/u/meera.codes shows 2 · 2 · 4 after a refresh; /u/nobody says No one with that handle; Viewing as Ananya shows 🐰");
  }
};

// ---------- Week 10 ----------
WEEKS[10] = {
  api: true,
  title: "React meets your API",
  start: "npm run seed, then the server running",
  async run() {
    section("Together");
    await check("all", "CORS lets the React app (5173) read replies", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5173" } });
      const allow = r.headers.get("access-control-allow-origin");
      return allow === "http://localhost:5173" || allow === "*" ? true : "no CORS header: npm install cors and uncomment the cors lines in server.js";
    });
    await check("all", "MeContext tells api.js who is asking (setUserId)", () =>
      has("client/src/context/MeContext.jsx", /setUserId\s*\(/, "call setUserId(me) in MeContext"));
    await check("all", "Pages use api.js instead of /data/*.json", () => {
      const files = ["pages/DiscoverPage", "pages/ProfilePage", "pages/SettingsPage", "pages/NewPostPage", "components/PostCard", "pages/FeedPage"];
      const missing = files.filter((f) => !/from\s+["']\.\.\/api(\.js)?["']/.test(code("client/src/" + f + ".jsx")));
      return missing.length ? "not using api.js yet: " + missing.join(", ") : true;
    });

    section("F1 · Profiles");
    await check("F1", "?interest=BADMINTON gives 4 (Meera and 3 more)", async () => expectCount(await get("/api/users?interest=BADMINTON", { user: "u1" }), 4));
    await check("F1", "PUT /api/me saves Meera's bio", async () => {
      const bio = "Lateral entry, new here. Learning React.";
      const r = await put("/api/me", { bio }, { user: "u1" });
      if (r.status !== 200) return expectStatus(r, 200);
      const again = await get("/api/users/" + MEERA, { user: "u1" });
      return again.json && again.json.bio === bio ? true : "the bio didn't change";
    });
    await check("F1", "Follow buttons call the API", () =>
      /\b(follow|unfollow)\s*\(/.test(code("client/src/components/PersonCard.jsx") + code("client/src/pages/ProfilePage.jsx") + code("client/src/pages/DiscoverPage.jsx"))
        ? true
        : "call follow(handle) / unfollow(handle) from api.js");

    section("F3 · Feed · pages of 10");
    const page = async (n) => {
      const r = await get("/api/feed?page=" + n, { user: "u1" });
      if (r.status !== 200) return { error: expectStatus(r, 200) };
      if (!r.json || !Array.isArray(r.json.posts)) return { error: "with ?page= reply { posts, page, totalPages }" };
      return r.json;
    };
    await check("F3", "Meera's feed: page 1 has 10, totalPages 2", async () => {
      const j = await page(1);
      if (j.error) return j.error;
      return j.posts.length === 10 && j.totalPages === 2 ? true : "got " + j.posts.length + " posts, totalPages " + j.totalPages;
    });
    await check("F3", "Page 2 has the other 4", async () => {
      const j = await page(2);
      if (j.error) return j.error;
      return j.posts.length === 4 ? true : "got " + j.posts.length;
    });
    await check("F3", "Without ?page the feed still works (14)", async () => expectCount(await get("/api/feed", { user: "u1" }), 14));
    await check("F3", "FeedPage uses the supplied Pager", () => has("client/src/pages/FeedPage.jsx", /<Pager/, "use <Pager />"));
    await trioCheck("F3", "Reporting twice shows the server's 409", async () =>
      expectStatus(await post("/api/posts/s37/report", {}, { user: "u3" }), 409));

    section("F2 · Posts");
    await check("F2", "Meera posts → s41 at the top of her feed", async () => {
      const r = await post("/api/posts", { text: SAMPLE_TEXT }, { user: "u1" });
      if (r.status !== 201) return expectStatus(r, 201);
      const j = await page(1);
      if (j.error) return j.error;
      return idOf(j.posts[0]) === "s41" ? true : "s41 should be first (newest first)";
    });
    await check("F2", "Hype s25 → 7; Ananya sees 7 too", async () => {
      const r = await post("/api/posts/s25/hype", {}, { user: "u1" });
      if (r.status !== 200 || r.json.hypeCount !== 7) return "hype: " + expectStatus(r, 200);
      const trending = listOf(await get("/api/trending", { user: "u3" })) || [];
      const s25 = trending.find((p) => idOf(p) === "s25");
      return s25 && s25.hypeCount === 7 ? true : "Ananya should see s25 at 7";
    });
    await check("F2", "PostCard shows the server's count (hype / unhype)", () =>
      /\bhype\s*\(/.test(code("client/src/components/PostCard.jsx")) && /\bunhype\s*\(/.test(code("client/src/components/PostCard.jsx"))
        ? true
        : "PostCard calls hype(post._id) and unhype(post._id) and shows the returned hypeCount");

    section("Hiding (F3 vibe check for a squad of 3, F2 Hide button for a squad of 2)");
    await trioCheck("F3", "Hide s40 in the vibe check → 1 report left", async () => {
      const r = await put("/api/reports/r2", { action: "HIDE" }, { user: "u9" });
      if (r.status !== 200) return expectStatus(r, 200);
      return expectCount(await get("/api/reports", { user: "u9" }), 1);
    });
    await pairCheck("F2", "The moderator's Hide button hides s40", async () => expectStatus(await put("/api/posts/s40/hide", {}, { user: "u9" }), 200));
    await check("all", "Hidden s40 is gone from Trending and the profile", async () => {
      const trending = listOf(await get("/api/trending", { user: "u1" })) || [];
      if (trending.some((p) => idOf(p) === "s40")) return "s40 is still in Trending";
      const c = await profileCounts("free.deals4u", { user: "u1" });
      return c.posts === 1 ? true : "@free.deals4u should show 1 post";
    });
    byEye("Stop the server: pages show an error with Try again, not a blank page");
  }
};

// ---------- Week 11 ----------
WEEKS[11] = {
  api: true,
  title: "Real accounts: signup and login",
  start: "npm run seed (sample users get the password Campus@123), then the server running",
  async run() {
    const kavya = { name: "Kavya", email: "kavya@campusvibe.test", handle: "kavya.k", password: "Kavya@2026", branch: "CSE", year: 2 };

    section("F2 · Posts · signup");
    await check("F2", "Sign up Kavya → 201, as u11 / STUDENT, no email in the reply", async () => {
      const r = await post("/api/auth/signup", kavya);
      if (r.status === 409) return "Kavya already exists: run npm run seed, then check again";
      if (r.status !== 201) return expectStatus(r, 201);
      if (/passwordHash/.test(r.text) || hasEmail(r.text)) return "the reply must not contain the email or passwordHash";
      return r.json.handle === "kavya.k" && (r.json.role === "STUDENT" || r.json.role === undefined) ? true : "reply { handle, role }";
    });
    await check("F2", "The same email again → 409", async () =>
      expectStatus(await post("/api/auth/signup", { ...kavya, handle: "kavya.two" }), 409));
    await check("F2", "The same handle again → 409", async () =>
      expectStatus(await post("/api/auth/signup", { ...kavya, email: "kavya2@campusvibe.test" }), 409));
    await check("F2", '"Meera Codes" as a handle → 400', async () =>
      expectStatus(await post("/api/auth/signup", { ...kavya, email: "mc@campusvibe.test", handle: "Meera Codes" }), 400));
    await check("F2", 'Password "12345" → 400', async () =>
      expectStatus(await post("/api/auth/signup", { ...kavya, email: "weak@campusvibe.test", handle: "weak.one", password: "12345" }), 400));
    await check("F2", "Year 7 → 400", async () =>
      expectStatus(await post("/api/auth/signup", { ...kavya, email: "y7@campusvibe.test", handle: "year.seven", year: 7 }), 400));

    section("F1 · Profiles · login");
    let meera = null;
    let mod = null;
    await check("F1", "Kavya logs in and posts", async () => {
      const r = await post("/api/auth/login", { email: kavya.email, password: kavya.password });
      if (r.status !== 200) return expectStatus(r, 200);
      if (!(r.json && r.json.token)) return "reply { token, handle, role }";
      const p = await post("/api/posts", { text: "Hi CampusVibe!" }, { token: r.json.token });
      if (p.status !== 201) return "posting: " + expectStatus(p, 201);
      return p.json.authorId === "u11" ? true : "Kavya should be u11 (use nextUserId), got " + p.json.authorId;
    });
    await check("F1", "Meera logs in with Campus@123", async () => {
      meera = await login("meera@campusvibe.test", "Campus@123");
      return meera ? true : "no token: is withDemoPasswords used in seed.js?";
    });
    await check("F1", "The moderator logs in and the role is MODERATOR", async () => {
      const r = await post("/api/auth/login", { email: "mod@campusvibe.test", password: "Campus@123" });
      mod = r.json && r.json.token;
      return r.json && r.json.role === "MODERATOR" ? true : expectStatus(r, 200);
    });
    await check("F1", "Wrong password and unknown email get the same 401", async () => {
      const a = await post("/api/auth/login", { email: "meera@campusvibe.test", password: "Wrong@123" });
      const b = await post("/api/auth/login", { email: "nobody@campusvibe.test", password: "Wrong@123" });
      if (a.status !== 401 || b.status !== 401) return "expected 401 and 401, got " + a.status + " and " + b.status;
      return a.json && b.json && a.json.message === b.json.message ? true : "use one message for both";
    });

    section("F3 · Feed · requireAuth and requireRole");
    await check("F3", "Only signup, login and /api/health are public", async () => {
      const h = await get("/api/health");
      if (h.status !== 200) return "/api/health: " + expectStatus(h, 200);
      const u = await get("/api/users");
      if (u.status !== 401) return "/api/users without a token: " + expectStatus(u, 401);
      return expectStatus(await get("/api/feed"), 401);
    });
    await check("F3", "A fake token → 401; the old x-user-id header → 401", async () => {
      const a = await get("/api/feed", { token: "not.a.token" });
      if (a.status !== 401) return "fake token: " + expectStatus(a, 401);
      return expectStatus(await get("/api/feed", { user: "u9" }), 401);
    });
    await check("F3", "Meera's token sees her 14-post feed", async () =>
      meera ? expectCount(await get("/api/feed", { token: meera }), 14) : "needs Meera's login above");
    await trioCheck("F3", "Meera's token on /api/reports → 403; the moderator's → 2", async () => {
      if (!meera || !mod) return "needs both logins above";
      const a = await get("/api/reports", { token: meera });
      if (a.status !== 403) return "Meera: " + expectStatus(a, 403);
      return expectCount(await get("/api/reports", { token: mod }), 2);
    });
    await pairCheck("F3", "Meera's token hiding s37 → 403; the moderator's → 200", async () => {
      if (!meera || !mod) return "needs both logins above";
      const a = await put("/api/posts/s37/hide", {}, { token: meera });
      if (a.status !== 403) return "Meera: " + expectStatus(a, 403);
      return expectStatus(await put("/api/posts/s37/hide", {}, { token: mod }), 200);
    });

    section("React");
    await check("F1", "LoginPage calls login", () => has("client/src/pages/LoginPage.jsx", /\blogin\s*\(|\/api\/auth\/login/, "call login(email, password) from api.js"));
    await check("F2", "SignupPage calls signup", () => has("client/src/pages/SignupPage.jsx", /\bsignup\s*\(|\/api\/auth\/signup/, "call signup({...}) from api.js"));
    await check("F3", "ProtectedRoute sends visitors to Login", () =>
      has("client/src/components/ProtectedRoute.jsx", /<Navigate/, 'return <Navigate to="/login" /> for visitors'));
    await check("all", '"Viewing as" is gone', () =>
      /setMe\s*\(/.test(code("client/src/components/Navbar.jsx")) ? 'remove the "Viewing as" picker from the Navbar' : true);
    byEye("In Compass, Kavya has a passwordHash starting $2b$10$");
  }
};

// ---------- Week 12 ----------
WEEKS[12] = {
  api: true,
  title: "A security check-up",
  start: "npm run seed; API on 5000",
  async run() {
    const meera = await login("meera@campusvibe.test", "Campus@123");

    section("F1 · Profiles · injection and privacy");
    await check("F1", 'Login with { "$ne": "" } as the email → 400', async () =>
      expectStatus(await post("/api/auth/login", { email: { $ne: "" }, password: "x" }), 400));
    await check("F1", "Login with a list as the email → 400", async () =>
      expectStatus(await post("/api/auth/login", { email: ["meera@campusvibe.test"], password: "Campus@123" }), 400));
    await check("F1", "No reply from people, profiles, the feed or Trending contains an email", async () => {
      if (!meera) return "Meera's login failed";
      const replies = {
        "/api/users": await get("/api/users", { token: meera }),
        "/api/users/meera.codes": await get("/api/users/" + MEERA, { token: meera }),
        "/api/feed": await get("/api/feed", { token: meera }),
        "/api/trending": await get("/api/trending", { token: meera })
      };
      const leaks = Object.keys(replies).filter((k) => hasEmail(replies[k].text) || /passwordHash/.test(replies[k].text));
      return leaks.length ? "email or passwordHash in " + leaks.join(", ") : true;
    });

    section("F2 · Posts · XSS and passwords");
    await check("F2", "A script in a post is stored as plain text", async () => {
      if (!meera) return "Meera's login failed";
      const xss = "<img src=x onerror=alert(1)>";
      const r = await post("/api/posts", { text: xss }, { token: meera });
      if (r.status !== 201) return expectStatus(r, 201);
      return r.json.text === xss ? true : "keep the text exactly; React shows it as plain text";
    });
    await check("F2", "No dangerouslySetInnerHTML in React (XSS)", () => {
      const hits = [];
      const walk = (d) => {
        for (const name of fs.readdirSync(d)) {
          const p = path.join(d, name);
          if (fs.statSync(p).isDirectory()) walk(p);
          else if (/dangerouslySetInnerHTML/.test(code(path.relative(ROOT, p)))) hits.push(name);
        }
      };
      if (exists("client/src")) walk(file("client/src"));
      return hits.length ? "remove dangerouslySetInnerHTML from " + hits.join(", ") : true;
    });
    await check("F2", "Signup and login replies never contain passwordHash", async () => {
      const s = await post("/api/auth/signup", { name: "Zoya", email: "zoya" + Date.now() + "@campusvibe.test", handle: "zoya" + (Date.now() % 100000), password: "Zoya@2026", branch: "IT", year: 1 });
      const l = await post("/api/auth/login", { email: "meera@campusvibe.test", password: "Campus@123" });
      if (/passwordHash/.test(s.text)) return "the signup reply contains passwordHash";
      return /passwordHash/.test(l.text) ? "the login reply contains passwordHash" : true;
    });
    await check("F2", 'Weak password "12345" → 400', async () =>
      expectStatus(await post("/api/auth/signup", { name: "Ravi", email: "ravi12@campusvibe.test", handle: "ravi.k", password: "12345", branch: "CSE", year: 2 }), 400));

    section("F3 · Feed · CORS and secrets");
    await check("F3", "Your React app (5173) is allowed", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5173" } });
      return r.headers.get("access-control-allow-origin") === "http://localhost:5173" ? true : "set cors({ origin: process.env.CLIENT_ORIGIN })";
    });
    await check("F3", "Another site (5500) is not allowed", async () => {
      const r = await get("/api/health", { headers: { Origin: "http://localhost:5500" } });
      const allow = r.headers.get("access-control-allow-origin");
      return allow === "*" || allow === "http://localhost:5500" ? "CORS allows every site: use CLIENT_ORIGIN only" : true;
    });
    await trioCheck("F3", "Every moderator route refuses Meera (403)", async () => {
      if (!meera) return "Meera's login failed";
      const tries = [await get("/api/reports", { token: meera }), await put("/api/reports/r1", { action: "HIDE" }, { token: meera })];
      const bad = tries.filter((r) => r.status !== 403);
      return bad.length ? bad.length + " moderator route(s) did not reply 403" : true;
    });
    await pairCheck("F3", "The hide route refuses Meera (403)", async () =>
      meera ? expectStatus(await put("/api/posts/s37/hide", {}, { token: meera }), 403) : "Meera's login failed");
    await check("F3", "server/.env is not in Git", () => {
      const g = git(["ls-files", "server/.env", ".env"]);
      if (!g.ok) return "is this folder a Git repository?";
      return g.text ? ".env is committed: git rm --cached server/.env, then commit" : true;
    });
    await check("F3", "No real JWT_SECRET is in the repository", () => {
      const g = git(["grep", "-n", "-E", "JWT_SECRET\\s*=\\s*\\S", "--", ".", ":!*.md", ":!tools/"]);
      return g.text ? "found: " + g.text.split("\n")[0] : true;
    });

    section("Proofs");
    await check("all", "Six proof screenshots in docs/screenshots/", () => {
      const n = filesIn("docs/screenshots", [".png", ".jpg", ".jpeg"]).filter((f) => /w12/i.test(f)).length;
      return n >= 6 ? true : "found " + n + " w12-… screenshots, need 6";
    });
  }
};

// ---------- Week 13 ----------
WEEKS[13] = {
  api: true,
  title: "Going live",
  start: "a freshly seeded Atlas database and your live addresses",
  usage: "node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app",
  async run() {
    const client = args[2];
    section("F1 · Profiles · Docker");
    await check("F1", "server/Dockerfile uses Node 22 and npm start", () => {
      const d = read("server/Dockerfile");
      if (!d) return "write server/Dockerfile";
      if (!/FROM\s+node:22/i.test(d)) return "start with FROM node:22-alpine";
      return /npm/.test(d) && /EXPOSE\s+5000/.test(d) ? true : "install with npm and EXPOSE 5000";
    });
    await check("F1", ".dockerignore keeps out node_modules and .env", () => {
      const d = read("server/.dockerignore");
      if (!d) return "write server/.dockerignore";
      return /node_modules/.test(d) && /\.env/.test(d) ? true : "list node_modules and .env";
    });

    section("F3 · Feed · the live API");
    await check("F3", "The live API answers /api/health over HTTPS", async () => {
      if (!/^https:\/\//.test(API)) return "give the https:// address of your API";
      const r = await get("/api/health");
      return r.status === 200 ? true : expectStatus(r, 200);
    });
    await check("F3", "The live moderator password is NOT Campus@123", async () => {
      const r = await post("/api/auth/login", { email: "mod@campusvibe.test", password: "Campus@123" });
      return r.status === 401 ? true : "anyone can log in as the moderator with Campus@123: set MODERATOR_PASSWORD and seed again";
    });
    await check("F3", "The live student password is NOT Campus@123", async () => {
      const r = await post("/api/auth/login", { email: "meera@campusvibe.test", password: "Campus@123" });
      return r.status === 401 ? true : "anyone can log in as Meera with Campus@123: set DEMO_PASSWORD and seed again";
    });
    await check("F3", "Everything but signup, login and health needs a token online", async () =>
      expectStatus(await get("/api/users"), 401));

    section("F2 · Posts · the live client");
    if (!client) {
      result("F2", "The live React app", false, "add your Vercel address: " + this.usage);
    } else {
      await check("F2", "The live React app opens", async () => {
        const r = await get("/", { base: client });
        return r.status === 200 && /id="root"/.test(r.text) ? true : expectStatus(r, 200);
      });
      await check("F2", "Page addresses work after a refresh (/feed)", async () => {
        const r = await get("/feed", { base: client });
        return r.status === 200 ? true : "keep client/vercel.json: " + expectStatus(r, 200);
      });
      await check("F3", "CORS allows your live React app", async () => {
        const r = await get("/api/health", { headers: { Origin: client.replace(/\/$/, "") } });
        return r.headers.get("access-control-allow-origin") === client.replace(/\/$/, "") ? true : "set CLIENT_ORIGIN on Render to " + client;
      });
    }

    section("All");
    await check("all", "CI pipeline is in the repo", () => needFile(".github/workflows/ci.yml"));
    await check("all", "package-lock.json files are committed (npm ci needs them)", () => {
      const g = git(["ls-files", "server/package-lock.json", "client/package-lock.json"]);
      if (!g.ok) return "is this folder a Git repository?";
      const missing = ["server/package-lock.json", "client/package-lock.json"].filter((f) => !g.text.includes(f));
      return missing.length ? "commit " + missing.join(" and ") + " (run npm install there first)" : true;
    });
    await check("all", "The README has your live links", () => {
      const host = API.replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      return read("README.md").includes(host) ? true : "add " + API + " (and your Vercel address) to README.md";
    });
    byEye("GitHub → Actions: the latest run is green");
    byEye("On phones: two classmates sign up, follow each other and hype each other's posts");
  }
};

// ---------- Week 14 ----------
WEEKS[14] = {
  title: "Demo day",
  start: "your finished repository",
  async run() {
    section("Submit");
    await check("all", "The repo is tagged v1.0", () => {
      const g = git(["tag", "-l", "v1.0"]);
      return g.text === "v1.0" ? true : "git tag v1.0, then git push --tags";
    });
    await check("all", "README has live links", () => (/https:\/\/\S+/.test(read("README.md")) ? true : "add your live links"));
    await check("all", "README is rewritten for your app (not the template's)", () =>
      /Start here \(Week 1/.test(read("README.md"))
        ? "replace the template README: what CampusVibe does, live links, screenshots, how to run, who built what, known limits"
        : true);
    await check("all", "README never shows moderator details or passwords", () => {
      const readme = read("README.md");
      if (/mod@campusvibe\.test/.test(readme)) return "remove the moderator account from README.md";
      return /PASSWORD\s*[=:]\s*\S/.test(readme) ? "remove the password values from README.md" : true;
    });
    await check("all", "milestones.md is filled for 14 weeks", () => {
      const rows = read("docs/milestones.md").split("\n").filter((l) => /^\|\s*\d+\s*\|/.test(l));
      const filled = rows.filter((l) => l.split("|").slice(3, -1).some((c) => c.trim().length > 0)).length;
      return filled >= 14 ? true : filled + " of 14 weeks filled";
    });
    await check("all", "Postman collections in postman/", () => (filesIn("postman", [".json"]).length >= (isPair() ? 2 : 3) ? true : "export each member's collection"));
    await check("all", "Screenshots in docs/screenshots/", () => {
      const n = filesIn("docs/screenshots", [".png", ".jpg", ".jpeg"]).length;
      return n >= 14 ? true : "found " + n + ", expected one per week at least";
    });
    byEye("Live site open 15 minutes early, logged in once in each window (student and moderator), backup recording ready");
  }
};

// =====================================================================
async function main() {
  const week = args[0] === undefined ? null : WEEKS[WEEK];
  if (!week) {
    console.log("Usage: node tools/check.js <week 0-14>      (0 = setup)");
    console.log("       node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app");
    process.exit(1);
  }
  if (WEEK === 13) {
    if (!args[1]) {
      console.log("Usage: " + week.usage);
      process.exit(1);
    }
    API = args[1].replace(/\/$/, "");
  } else if (args[1]) {
    API = args[1].replace(/\/$/, "");
  }

  console.log(bold("\nCampusVibe · Week " + WEEK + " · " + week.title));
  console.log(grey("Start from: " + week.start));

  if (week.api && !(await serverUp())) {
    console.log(red("\n✗ The API is not answering at " + API + "/api/health"));
    console.log(yellow("  → Start it: open a terminal in server/ and run npm run dev"));
    process.exit(1);
  }

  try {
    await week.run.call(week);
  } catch (error) {
    if (error.serverDown) {
      console.log(red("\n✗ " + error.message + " (did the server crash? look at its terminal)"));
      failed++;
    } else {
      throw error;
    }
  }

  console.log("");
  const owners = Object.keys(byOwner).map((o) => o + " " + byOwner[o].passed + "/" + (byOwner[o].passed + byOwner[o].failed));
  console.log(grey(owners.join(" · ")));
  if (failed === 0) {
    console.log(green(bold("All " + passed + " checks passed.")) + " Commit and push, then show your faculty.");
    console.log(grey("A pass is a good sign, not your grade: the live demo and your viva show that you understand your code."));
  } else {
    console.log(bold(passed + " passed, " + failed + " to fix.") + " Fix the ✗ lines, then run the check again.");
  }
  process.exit(failed === 0 ? 0 : 1);
}

main();
