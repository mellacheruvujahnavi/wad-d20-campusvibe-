// CampusVibe · supplied in Week 10. One small function per endpoint.
//
// Use it from any component:
//   import { getFeed, hype } from "../api.js";
//   const reply = await getFeed(1);          // { posts, page, totalPages }
//   const { hypeCount } = await hype("s25"); // 7
//
// If the server replies 400, 401, 403, 404 or 409, the function throws an Error whose
// .message is the server's own message, e.g. "You already reported this".

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// ---- Week 10 only: who is asking ----
// MeContext calls setUserId(me) whenever "Viewing as" changes. Sent as x-user-id. Delete in Week 11.
let userId = "u1";
export function setUserId(id) {
  userId = id;
}

// ---- Week 11: real login ----
// AuthContext calls setToken() after login. When a token exists it is sent instead of x-user-id.
let token = null;
export function setToken(newToken) {
  token = newToken;
}

async function request(path, method = "GET", body) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers.Authorization = "Bearer " + token;
  } else if (userId) {
    headers["x-user-id"] = userId;
  }

  const response = await fetch(API_URL + path, {
    method: method,
    headers: headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) {
    throw new Error(data && data.message ? data.message : "Something went wrong");
  }
  return data;
}

// F1 · Profiles
export const getUsers = (interest) => request("/api/users" + (interest ? "?interest=" + interest : ""));
export const getProfile = (handle) => request("/api/users/" + handle);
export const follow = (handle) => request("/api/users/" + handle + "/follow", "POST");
export const unfollow = (handle) => request("/api/users/" + handle + "/follow", "DELETE");
export const updateMe = (changes) => request("/api/me", "PUT", changes);

// F2 · Posts
export const createPost = (text) => request("/api/posts", "POST", { text: text });
export const deletePost = (postId) => request("/api/posts/" + postId, "DELETE");
export const hype = (postId) => request("/api/posts/" + postId + "/hype", "POST");
export const unhype = (postId) => request("/api/posts/" + postId + "/hype", "DELETE");

// F3 · Feed
export const getFeed = (page) => request("/api/feed?page=" + page);
export const getTrending = () => request("/api/trending");
export const report = (postId) => request("/api/posts/" + postId + "/report", "POST");
export const getReports = () => request("/api/reports");
export const decideReport = (reportId, action) => request("/api/reports/" + reportId, "PUT", { action: action });
export const hidePost = (postId) => request("/api/posts/" + postId + "/hide", "PUT"); // squads of 2

// Week 11
export const login = (email, password) => request("/api/auth/login", "POST", { email: email, password: password });
export const signup = (details) => request("/api/auth/signup", "POST", details);
