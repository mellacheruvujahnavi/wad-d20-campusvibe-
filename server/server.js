// CampusVibe API · supplied in Week 4. Read it, but you only need to change the lines marked "Week N".
require("dotenv").config();
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const openapi = require("./docs/openapi");

const app = express();
app.use(express.json()); // lets routes read JSON from req.body

// Week 10: allow React (port 5173) to call this API.
//   npm install cors, then uncomment the next two lines.
// const cors = require("cors");
// app.use(cors({ origin: process.env.CLIENT_ORIGIN }));

// Week 5 (F3): your logger runs FIRST, so it sees every request.
// app.use(require("./middleware/logger"));

// Is the server alive? Try GET http://localhost:5000/api/health  (always public)
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "CampusVibe" });
});

// Your routes. Each feature owner fills in their own file.
app.use("/api", require("./routes/users"));         // F1 · Profiles (/api/users…, Week 10: /api/me)
app.use("/api/posts", require("./routes/posts"));   // F2 · Posts    (new post, delete, hype)
app.use("/api", require("./routes/feed"));          // F3 · Feed     (/api/feed, /api/trending, report)
app.use("/api/reports", require("./routes/reports")); // F3 · Feed   (Week 5: the moderator's vibe check)
// Week 11: app.use("/api/auth", require("./routes/auth"));

// API documentation page: http://localhost:5000/api/docs
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openapi));

// Week 5 (F2): your errorHandler runs LAST, after every route.
// app.use(require("./middleware/errorHandler"));

const PORT = process.env.PORT || 5000;

async function start() {
  // Week 7: connect to MongoDB before listening. Uncomment the next line.
  // await require("./db").connectDB();
  app.listen(PORT, () => {
    console.log("CampusVibe API on http://localhost:" + PORT);
    console.log("API docs on    http://localhost:" + PORT + "/api/docs");
  });
}

// Start only when run directly (npm run dev). Tests import the app without starting it.
if (require.main === module) {
  start();
}

module.exports = app;
