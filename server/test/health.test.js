// CampusVibe · supplied test (Week 13). Run with: npm test
// GitHub Actions runs it on every push (see .github/workflows/ci.yml).
const test = require("node:test");
const assert = require("node:assert");
const app = require("../server");

test("GET /api/health answers ok", async () => {
  const server = app.listen(0); // any free port
  const port = server.address().port;
  try {
    const response = await fetch("http://localhost:" + port + "/api/health");
    const body = await response.json();
    assert.strictEqual(response.status, 200);
    assert.strictEqual(body.status, "ok");
  } finally {
    server.close();
  }
});
