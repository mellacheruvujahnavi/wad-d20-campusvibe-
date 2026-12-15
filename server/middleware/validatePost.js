// F2 · Posts · Week 5 · validatePost
// text must be a string (400), then 1 to 280 characters after trimming (400). The full code is on handbook page 22.

function validatePost(req, res, next) {
  // TODO: typeof req.body.text !== "string" -> 400 "Post text must be text"
  // TODO: trimmed length < 1 -> 400 "Write something first"
  // TODO: trimmed length > 280 -> 400 "Posts are 280 characters at most"
  // TODO: req.body.text = trimmed;
  next();
}

module.exports = validatePost;
