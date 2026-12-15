// F1 · Profiles · web/js/discover.js
// Week 2: plain JavaScript (var, function, for, if). Supplied: USERS, findUser, isFollowing (data.js),
// personCard, getList, saveList (helpers.js) and ME = "u1" (me.js).
// Week 3: load users.json with fetch, async/await, arrow functions, destructuring, template literals.
// Steps: weekly-tasks/week-02-javascript/README.md

// Week 2 · step 1: draw everyone except Meera (ME) and the moderator (role "MODERATOR")
// into #people with a for loop and personCard(user). 8 people.
function showPeople(list) {
    // TODO
}

// Week 2 · step 2: keep only people whose name or handle contains the search text, then showPeople.
function applySearch() {
    // TODO
}

// Week 2 · step 3: Follow / Following toggles, saved with saveList("following", ...).
// Start the list from the sample data: Meera follows u2, u3, u6, u7 (isFollowing(ME, id)).
function toggleFollow(userId) {
    // TODO
}

// Run when the page opens.
// TODO: applySearch();
// TODO: document.getElementById("searchBox").addEventListener("input", applySearch);
