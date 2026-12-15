// F2 · Posts · Week 6 · the Post model
// The full schema is in weekly-tasks/week-06-mongodb/README.md (handbook page 24).
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  _id: String // "s25"
  // TODO: authorId (required), text (required, 1 to 280), hypedBy [String],
  // TODO: hypeCount (Number, default 0), hidden (Boolean, default false)
}, { timestamps: true });

// TODO: postSchema.index({ authorId: 1, createdAt: -1 });   // a profile's posts
// TODO: postSchema.index({ hypeCount: -1 });                // Trending

module.exports = mongoose.model("Post", postSchema);
