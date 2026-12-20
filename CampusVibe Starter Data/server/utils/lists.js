// CampusVibe · supplied helper for Weeks 4–5 (arrays).

// topHyped(posts, 10): the visible posts with the most hypes, newest first on a tie.
function topHyped(posts, howMany) {
  const visible = posts.filter((post) => post.hidden === false);
  visible.sort((a, b) => {
    if (b.hypeCount !== a.hypeCount) {
      return b.hypeCount - a.hypeCount;
    }
    return b.createdAt.localeCompare(a.createdAt);
  });
  return visible.slice(0, howMany);
}

module.exports = { topHyped };
