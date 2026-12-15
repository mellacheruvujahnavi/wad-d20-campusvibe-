// CampusVibe · supplied helpers for Weeks 2–3. You don't need to change this file.

// getList("hyped") returns a saved list from localStorage, or an empty list.
function getList(key) {
  var saved = localStorage.getItem(key);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// saveList("hyped", ["s25"]) saves a list in localStorage.
function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

// personCard(user) returns the HTML for one person card on Discover.
function personCard(user) {
  var chips = "";
  for (var i = 0; i < user.interests.length; i++) {
    chips = chips + '<span class="chip">' + user.interests[i] + "</span>";
  }
  return '<div class="person-card">' +
    '<div class="avatar ' + user.colour + '">' + user.avatar + "</div>" +
    "<h3>" + user.name + "</h3>" +
    '<p class="handle">@' + user.handle + " · " + user.branch + " · Year " + user.year + "</p>" +
    "<div>" + chips + "</div>" +
    '<button class="follow" data-id="' + user._id + '">Follow</button>' +
    "</div>";
}

// postCard(post, author, count) returns the HTML for one post card.
// The post text is added with textContent later, never as HTML (see Week 12).
function postCard(post, author, count) {
  return '<div class="post-card" data-id="' + post._id + '">' +
    '<div class="post-head"><span class="avatar ' + author.colour + '">' + author.avatar + "</span>" +
    "<b>" + author.name + "</b> <span class=\"handle\">@" + author.handle + "</span></div>" +
    '<p class="post-text"></p>' +
    '<button class="hype" data-id="' + post._id + '">🔥 Hype · ' + count + "</button>" +
    '<button class="report" data-id="' + post._id + '">Report</button>' +
    "</div>";
}

// topHyped(POSTS, 10) returns the 10 visible posts with the most hypes (newest first on a tie).
function topHyped(posts, howMany) {
  var visible = [];
  for (var i = 0; i < posts.length; i++) {
    if (posts[i].hidden === false) {
      visible.push(posts[i]);
    }
  }
  visible.sort(function (a, b) {
    if (b.hypeCount !== a.hypeCount) {
      return b.hypeCount - a.hypeCount;
    }
    if (a.createdAt < b.createdAt) {
      return 1;
    }
    return -1;
  });
  return visible.slice(0, howMany);
}
