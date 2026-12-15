// Swagger (OpenAPI) description of the CampusVibe API. Shown at /api/docs.
// All 9 Week 4 endpoints are listed for you. Week 5 adds follow and the moderator routes: add them here.
const handle = { name: "handle", in: "path", required: true, schema: { type: "string", example: "meera.codes" } };
const id = { name: "id", in: "path", required: true, schema: { type: "string", example: "s25" } };
const asUser = { name: "userId", in: "query", schema: { type: "string", example: "u1" }, description: "Weeks 4 only: who is asking" };
const json = (example) => ({ required: true, content: { "application/json": { example: example } } });

module.exports = {
  openapi: "3.0.3",
  info: { title: "CampusVibe API", version: "1.0.0", description: "The campus social network API. WAD Capstone, VNRVJIET." },
  servers: [{ url: "http://localhost:5000" }],
  paths: {
    "/api/health": { get: { tags: ["Health"], summary: "Is the server running?", responses: { 200: { description: "{ status: 'ok' }" } } } },

    "/api/users": { get: { tags: ["F1 · Profiles"], summary: "People (worked example)", responses: { 200: { description: "10 people, public fields only" } } } },
    "/api/users/{handle}": {
      get: { tags: ["F1 · Profiles"], summary: "A profile, with counts", parameters: [handle], responses: { 200: { description: "Profile with posts, followers, following" }, 404: { description: "No one with that handle" } } },
      put: { tags: ["F1 · Profiles"], summary: "Change the bio", parameters: [handle, asUser], requestBody: json({ bio: "Learning React. Will trade dosa for DSA help." }), responses: { 200: { description: "The profile" } } }
    },

    "/api/posts": { post: { tags: ["F2 · Posts"], summary: "New post", parameters: [asUser], requestBody: json({ text: "Anyone up for a DSA study group on Saturday? 📚" }), responses: { 201: { description: "The new post, s41" } } } },
    "/api/posts/{id}": { delete: { tags: ["F2 · Posts"], summary: "Delete a post", parameters: [id, asUser], responses: { 200: { description: "Deleted" } } } },
    "/api/posts/{id}/hype": { post: { tags: ["F2 · Posts"], summary: "🔥 Hype (once)", parameters: [id, asUser], responses: { 200: { description: "{ hypeCount }" } } } },

    "/api/feed": { get: { tags: ["F3 · Feed"], summary: "Following feed", parameters: [asUser], responses: { 200: { description: "Posts with authors, newest first" } } } },
    "/api/trending": { get: { tags: ["F3 · Feed"], summary: "Top 10 by hypes", responses: { 200: { description: "10 posts, s21 first" } } } },
    "/api/posts/{id}/report": { post: { tags: ["F3 · Feed"], summary: "Report (once)", parameters: [id, asUser], responses: { 201: { description: "The report" }, 409: { description: "You already reported this" } } } }
  }
};
