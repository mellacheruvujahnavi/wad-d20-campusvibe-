// CampusVibe · supplied helpers (Week 4 onwards). You don't need to change this file.

// The only user fields anyone else may see. Never email, never passwordHash.
const PUBLIC_FIELDS = ["_id", "name", "handle", "role", "branch", "year", "bio", "interests", "avatar", "colour"];

function publicUser(user) {
  const result = {};
  for (const field of PUBLIC_FIELDS) {
    result[field] = user[field];
  }
  return result;
}

// Weeks 4–6 (arrays): attach the public author to a post, for showing it in a feed.
function withAuthor(post, users) {
  const author = users.find((u) => u._id === post.authorId);
  return { ...post, author: author ? publicUser(author) : null };
}

// Week 11: a handle is 3 to 15 characters: lowercase letters, numbers and dots.
function isValidHandle(handle) {
  if (typeof handle !== "string") {
    return false;
  }
  if (handle.length < 3 || handle.length > 15) {
    return false;
  }
  const allowed = "abcdefghijklmnopqrstuvwxyz0123456789.";
  for (const character of handle) {
    if (!allowed.includes(character)) {
      return false;
    }
  }
  return true;
}

// Week 11: the next user id, e.g. "u11". Pass the User model.
async function nextUserId(User) {
  const users = await User.find({}, { _id: 1 });
  let highest = 0;
  for (const user of users) {
    highest = Math.max(highest, Number(user._id.slice(1)));
  }
  return "u" + (highest + 1);
}

module.exports = { PUBLIC_FIELDS, publicUser, withAuthor, isValidHandle, nextUserId };
