// F1 · Profiles · Week 5 · validateProfile (on PUT /api/users/:handle, and Week 10 PUT /api/me)
// bio: text, up to 120 characters · interests: up to 3, each one from server/data/interests.json. Else 400.
const INTERESTS = require("../data/interests.json");

function validateProfile(req, res, next) {
  // TODO: bio given but not a string, or longer than 120 -> 400 "Bio is 120 characters at most"
  // TODO: interests given but not an array, more than 3, or one not in INTERESTS -> 400 "Choose up to 3 interests from the list"
  next();
}

module.exports = validateProfile;
