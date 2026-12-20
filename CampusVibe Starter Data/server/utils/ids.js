// CampusVibe · supplied helper. Post ids are text like "s40"; the next id is one above the highest that exists now.

// Weeks 4–5 (arrays): nextPostIdFromArray(posts) -> "s41"
function nextPostIdFromArray(posts) {
  let max = 0;
  for (const post of posts) {
    max = Math.max(max, Number(post._id.slice(1)));
  }
  return "s" + String(max + 1).padStart(2, "0");
}

// Week 7 (MongoDB): await nextPostId(Post) -> "s41"
async function nextPostId(Post) {
  const posts = await Post.find({}, { _id: 1 });
  return nextPostIdFromArray(posts);
}

module.exports = { nextPostIdFromArray, nextPostId };
