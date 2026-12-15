// CampusVibe · supplied helper for Week 7. You don't need to change this file.
// Each function checks and changes the post in ONE database step, so a hype can never count twice.
const Post = require("../models/Post");

// Adds userId to the post's hypedBy list, only if it isn't there yet.
async function hypePost(postId, userId) {
  await Post.updateOne(
    { _id: postId, hidden: false, hypedBy: { $ne: userId } },   // only if not hyped yet
    { $push: { hypedBy: userId }, $inc: { hypeCount: 1 } }
  );
  return Post.findOne({ _id: postId, hidden: false });           // null if missing or hidden
}

// Removes userId from the post's hypedBy list, only if it is there.
async function unhypePost(postId, userId) {
  await Post.updateOne(
    { _id: postId, hidden: false, hypedBy: userId },             // only if hyped
    { $pull: { hypedBy: userId }, $inc: { hypeCount: -1 } }
  );
  return Post.findOne({ _id: postId, hidden: false });
}

module.exports = { hypePost, unhypePost };
// In a route:  const post = await hypePost(req.params.id, req.user._id);
//              if (post === null) -> 404, else res.json({ hypeCount: post.hypeCount })
