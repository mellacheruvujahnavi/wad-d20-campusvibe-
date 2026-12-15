// CampusVibe sample data for Week 2. Plain JavaScript: three global variables and two helpers.
// Users have no email here: pages only ever see public profile fields.

var USERS = [
  {
    "_id": "u1",
    "name": "Meera Nair",
    "handle": "meera.codes",
    "role": "STUDENT",
    "branch": "CSE",
    "year": 2,
    "bio": "Lateral entry, new here. Learning React. Will trade dosa for DSA help.",
    "interests": [
      "CODING",
      "BADMINTON",
      "MUSIC"
    ],
    "avatar": "🐼",
    "colour": "mint"
  },
  {
    "_id": "u2",
    "name": "Rahul Varma",
    "handle": "rahul.dev",
    "role": "STUDENT",
    "branch": "CSE",
    "year": 2,
    "bio": "Coding Club. Breaking things so you don’t have to.",
    "interests": [
      "CODING",
      "GAMING",
      "CRICKET"
    ],
    "avatar": "🦊",
    "colour": "peach"
  },
  {
    "_id": "u3",
    "name": "Ananya Rao",
    "handle": "ananya.r",
    "role": "STUDENT",
    "branch": "ECE",
    "year": 2,
    "bio": "Badminton, sketching, too many playlists.",
    "interests": [
      "BADMINTON",
      "ART",
      "MUSIC"
    ],
    "avatar": "🐰",
    "colour": "lilac"
  },
  {
    "_id": "u4",
    "name": "Farhan Ali",
    "handle": "farhan.clicks",
    "role": "STUDENT",
    "branch": "MECH",
    "year": 3,
    "bio": "Photography Club. I take the photos, you take the credit.",
    "interests": [
      "PHOTOGRAPHY",
      "TRAVEL",
      "FOOD"
    ],
    "avatar": "🐯",
    "colour": "sky"
  },
  {
    "_id": "u5",
    "name": "Divya Menon",
    "handle": "divya.sings",
    "role": "STUDENT",
    "branch": "EEE",
    "year": 2,
    "bio": "Music Club vocals. Open mic every month.",
    "interests": [
      "MUSIC",
      "DANCE",
      "FOOD"
    ],
    "avatar": "🐨",
    "colour": "lemon"
  },
  {
    "_id": "u6",
    "name": "Karthik Reddy",
    "handle": "karthik.k",
    "role": "STUDENT",
    "branch": "CSE",
    "year": 3,
    "bio": "Cricket captain, CSE B. Gym at 6 a.m., don’t ask.",
    "interests": [
      "CRICKET",
      "BADMINTON",
      "FITNESS"
    ],
    "avatar": "🦁",
    "colour": "peach"
  },
  {
    "_id": "u7",
    "name": "Sneha Iyer",
    "handle": "sneha.designs",
    "role": "STUDENT",
    "branch": "IT",
    "year": 2,
    "bio": "UI design and badminton. Figma tabs: 37.",
    "interests": [
      "ART",
      "BADMINTON",
      "CODING"
    ],
    "avatar": "🦄",
    "colour": "pink"
  },
  {
    "_id": "u8",
    "name": "Arjun Das",
    "handle": "arjun.reads",
    "role": "STUDENT",
    "branch": "CSE",
    "year": 4,
    "bio": "Final year. Placement tips, book reviews, mild chaos.",
    "interests": [
      "BOOKS",
      "CODING",
      "TRAVEL"
    ],
    "avatar": "🐢",
    "colour": "mint"
  },
  {
    "_id": "u9",
    "name": "Vibe Mod",
    "handle": "vibe.mod",
    "role": "MODERATOR",
    "branch": "Team",
    "year": null,
    "bio": "Keeping CampusVibe kind. Report anything that isn’t.",
    "interests": [],
    "avatar": "🛡️",
    "colour": "sky"
  },
  {
    "_id": "u10",
    "name": "Deal Guru",
    "handle": "free.deals4u",
    "role": "STUDENT",
    "branch": "ECE",
    "year": 1,
    "bio": "Best offers daily!!!",
    "interests": [
      "GAMING"
    ],
    "avatar": "🐙",
    "colour": "lemon"
  }
];

var POSTS = [
  {
    "_id": "s01",
    "authorId": "u9",
    "text": "Welcome to CampusVibe! 👋 Follow people you know, post what’s happening, and hype the good stuff. Be kind: anything that isn’t gets a vibe check.",
    "hypedBy": [
      "u3",
      "u4",
      "u5",
      "u6",
      "u7",
      "u8"
    ],
    "hypeCount": 6,
    "hidden": false,
    "createdAt": "2026-12-01T09:00:00Z"
  },
  {
    "_id": "s02",
    "authorId": "u8",
    "text": "Placement season tip #1: your resume is one page. Not two. Not “1.5 with small font”. One. 📄",
    "hypedBy": [
      "u4",
      "u5",
      "u6",
      "u7",
      "u9"
    ],
    "hypeCount": 5,
    "hidden": false,
    "createdAt": "2026-12-01T12:00:00Z"
  },
  {
    "_id": "s03",
    "authorId": "u4",
    "text": "Golden hour from the Block D terrace yesterday. The campus looks unreal at 5:40 p.m. 📷",
    "hypedBy": [
      "u5",
      "u6",
      "u7",
      "u8",
      "u9",
      "u2"
    ],
    "hypeCount": 6,
    "hidden": false,
    "createdAt": "2026-12-01T15:00:00Z"
  },
  {
    "_id": "s04",
    "authorId": "u5",
    "text": "Open mic this Friday, 7 p.m., open-air theatre. 14 acts. Bring a blanket and a friend 🎤",
    "hypedBy": [
      "u6",
      "u7",
      "u8",
      "u9",
      "u2"
    ],
    "hypeCount": 5,
    "hidden": false,
    "createdAt": "2026-12-01T18:00:00Z"
  },
  {
    "_id": "s05",
    "authorId": "u2",
    "text": "Pushed to main without pulling first. Merge conflict in 9 files. Learn from my pain: git pull FIRST. 💀",
    "hypedBy": [
      "u7",
      "u8",
      "u9",
      "u3",
      "u4",
      "u5"
    ],
    "hypeCount": 6,
    "hidden": false,
    "createdAt": "2026-12-02T09:00:00Z"
  },
  {
    "_id": "s06",
    "authorId": "u8",
    "text": "Finished “Atomic Habits” on the bus this week. Best idea: make the good habit the easy one. 📚",
    "hypedBy": [
      "u9",
      "u2"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-02T12:00:00Z"
  },
  {
    "_id": "s07",
    "authorId": "u3",
    "text": "Badminton courts are free after 5 p.m. this week. Doubles anyone? 🏸",
    "hypedBy": [
      "u9",
      "u2",
      "u4",
      "u5"
    ],
    "hypeCount": 4,
    "hidden": false,
    "createdAt": "2026-12-02T15:00:00Z"
  },
  {
    "_id": "s08",
    "authorId": "u6",
    "text": "Inter-branch cricket semi-final tomorrow, 3 p.m., main ground. CSE vs MECH. Come shout for us 🏏",
    "hypedBy": [
      "u2",
      "u3",
      "u4",
      "u5",
      "u7"
    ],
    "hypeCount": 5,
    "hidden": false,
    "createdAt": "2026-12-02T18:00:00Z"
  },
  {
    "_id": "s09",
    "authorId": "u4",
    "text": "Photo walk this Sunday at 6 a.m. Phones are fine. Good photos come from seeing, not cameras.",
    "hypedBy": [
      "u3",
      "u5",
      "u6"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-03T09:00:00Z"
  },
  {
    "_id": "s10",
    "authorId": "u5",
    "text": "The new canteen paneer roll is ₹40 and honestly elite 🌯",
    "hypedBy": [
      "u4",
      "u6",
      "u7",
      "u8"
    ],
    "hypeCount": 4,
    "hidden": false,
    "createdAt": "2026-12-03T12:00:00Z"
  },
  {
    "_id": "s11",
    "authorId": "u7",
    "text": "Redesigned our club poster three times. Version 3: less text, bigger date. Always bigger date. 🎨",
    "hypedBy": [
      "u5",
      "u6",
      "u8"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-03T15:00:00Z"
  },
  {
    "_id": "s12",
    "authorId": "u8",
    "text": "Mock interview day next week. Prepare one project you can explain in 2 minutes. That’s it. That’s the tip.",
    "hypedBy": [
      "u6",
      "u7",
      "u9",
      "u2"
    ],
    "hypeCount": 4,
    "hidden": false,
    "createdAt": "2026-12-03T18:00:00Z"
  },
  {
    "_id": "s13",
    "authorId": "u1",
    "text": "Day 1 at the new campus. Everyone says the canteen dosa is elite. They were right 🍽️",
    "hypedBy": [
      "u7",
      "u8",
      "u9"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-04T09:00:00Z"
  },
  {
    "_id": "s14",
    "authorId": "u2",
    "text": "Coding Club meets Thursday 4 p.m., Lab 3. Topic: building your first API. No experience needed 💻",
    "hypedBy": [
      "u8",
      "u9",
      "u3",
      "u4"
    ],
    "hypeCount": 4,
    "hidden": false,
    "createdAt": "2026-12-04T12:00:00Z"
  },
  {
    "_id": "s15",
    "authorId": "u4",
    "text": "Rain + old library windows = my new favourite photo 🌧️",
    "hypedBy": [
      "u9",
      "u2"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-04T15:00:00Z"
  },
  {
    "_id": "s16",
    "authorId": "u5",
    "text": "Looking for a guitarist for the Music Club band. We practise Tue and Sat evenings 🎸",
    "hypedBy": [
      "u2",
      "u3"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-04T18:00:00Z"
  },
  {
    "_id": "s17",
    "authorId": "u3",
    "text": "Sketched the clock tower during a free period. Not bad for 20 minutes ✏️",
    "hypedBy": [
      "u4",
      "u5",
      "u6"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-05T09:00:00Z"
  },
  {
    "_id": "s18",
    "authorId": "u8",
    "text": "Reminder: aptitude practice is 45 minutes a day, not 6 hours the night before. Ask me how I know.",
    "hypedBy": [
      "u4",
      "u5",
      "u6"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-05T12:00:00Z"
  },
  {
    "_id": "s19",
    "authorId": "u4",
    "text": "Hostel Day decorations are going up. Wing C is doing a railway station theme 🚂",
    "hypedBy": [
      "u5",
      "u6"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-05T15:00:00Z"
  },
  {
    "_id": "s20",
    "authorId": "u5",
    "text": "Dance practice moved to the seminar hall this week. Same time, 6 p.m. 💃",
    "hypedBy": [
      "u6"
    ],
    "hypeCount": 1,
    "hidden": false,
    "createdAt": "2026-12-05T18:00:00Z"
  },
  {
    "_id": "s21",
    "authorId": "u6",
    "text": "WE WON. CSE beat ECE in the inter-branch final by 12 runs 🏏🏆 Thank you for coming!",
    "hypedBy": [
      "u7",
      "u8",
      "u9",
      "u2",
      "u3",
      "u4",
      "u5"
    ],
    "hypeCount": 7,
    "hidden": false,
    "createdAt": "2026-12-06T09:00:00Z"
  },
  {
    "_id": "s22",
    "authorId": "u1",
    "text": "Looking for people to play badminton in the evenings 🏸 Courts near the hostel, 5 p.m.?",
    "hypedBy": [
      "u8",
      "u9"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-06T12:00:00Z"
  },
  {
    "_id": "s23",
    "authorId": "u8",
    "text": "Library is open till midnight during exams. Reading hall only, carry your ID after 8 p.m.",
    "hypedBy": [
      "u9",
      "u2",
      "u3"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-06T15:00:00Z"
  },
  {
    "_id": "s24",
    "authorId": "u7",
    "text": "Free UI tip: 8 px spacing everywhere. Your app instantly looks more professional ✨",
    "hypedBy": [
      "u2",
      "u3",
      "u4",
      "u5"
    ],
    "hypeCount": 4,
    "hidden": false,
    "createdAt": "2026-12-06T18:00:00Z"
  },
  {
    "_id": "s25",
    "authorId": "u2",
    "text": "Hackathon this Saturday! 24 hours, free food, prizes for first-years. Register at the club desk 🔥",
    "hypedBy": [
      "u3",
      "u4",
      "u5",
      "u6",
      "u7",
      "u8"
    ],
    "hypeCount": 6,
    "hidden": false,
    "createdAt": "2026-12-07T09:00:00Z"
  },
  {
    "_id": "s26",
    "authorId": "u4",
    "text": "Best chai on campus is the stall near Block A. Fight me ☕",
    "hypedBy": [
      "u5",
      "u6",
      "u7"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-07T12:00:00Z"
  },
  {
    "_id": "s27",
    "authorId": "u8",
    "text": "Group discussion tip: one clear point with an example beats five vague ones.",
    "hypedBy": [
      "u5"
    ],
    "hypeCount": 1,
    "hidden": false,
    "createdAt": "2026-12-07T15:00:00Z"
  },
  {
    "_id": "s28",
    "authorId": "u5",
    "text": "Open mic recap: 14 acts, 300 people, zero stage fright (lie). Thank you all 🎶",
    "hypedBy": [
      "u6",
      "u7",
      "u8"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-07T18:00:00Z"
  },
  {
    "_id": "s29",
    "authorId": "u6",
    "text": "Gym at 6 a.m. is peaceful. Gym at 6 p.m. is a festival. Choose wisely 🏋️",
    "hypedBy": [
      "u7",
      "u8"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-08T09:00:00Z"
  },
  {
    "_id": "s30",
    "authorId": "u3",
    "text": "Ananya’s exam survival kit: one playlist, one water bottle, zero phone 🎧",
    "hypedBy": [
      "u8",
      "u9"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-08T12:00:00Z"
  },
  {
    "_id": "s31",
    "authorId": "u8",
    "text": "Resume review this week: DM me in the Coding Club. Bring a printed copy.",
    "hypedBy": [
      "u9"
    ],
    "hypeCount": 1,
    "hidden": false,
    "createdAt": "2026-12-08T15:00:00Z"
  },
  {
    "_id": "s32",
    "authorId": "u4",
    "text": "Hostel Day photos are up on the Photography Club board. Find yourself 📸",
    "hypedBy": [
      "u2",
      "u3",
      "u5"
    ],
    "hypeCount": 3,
    "hidden": false,
    "createdAt": "2026-12-08T18:00:00Z"
  },
  {
    "_id": "s33",
    "authorId": "u5",
    "text": "Who else has the 8 a.m. lab tomorrow? Coffee before, complaints after ☕",
    "hypedBy": [
      "u3",
      "u4"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-09T09:00:00Z"
  },
  {
    "_id": "s34",
    "authorId": "u8",
    "text": "Final-year advice nobody asked for: start your project early. Future you says thanks.",
    "hypedBy": [
      "u4",
      "u5"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-09T12:00:00Z"
  },
  {
    "_id": "s35",
    "authorId": "u7",
    "text": "Made a dark-mode version of our timetable. Your eyes at 11 p.m. will thank me 🌙",
    "hypedBy": [
      "u5",
      "u6"
    ],
    "hypeCount": 2,
    "hidden": false,
    "createdAt": "2026-12-09T15:00:00Z"
  },
  {
    "_id": "s36",
    "authorId": "u4",
    "text": "New cycle stand near Block C has a roof. Your seat stays dry now 🚲",
    "hypedBy": [
      "u6"
    ],
    "hypeCount": 1,
    "hidden": false,
    "createdAt": "2026-12-09T18:00:00Z"
  },
  {
    "_id": "s37",
    "authorId": "u10",
    "text": "FREE RECHARGE for every student!!! Click the link in my bio to claim now 💸💸💸",
    "hypedBy": [],
    "hypeCount": 0,
    "hidden": false,
    "createdAt": "2026-12-10T09:00:00Z"
  },
  {
    "_id": "s38",
    "authorId": "u5",
    "text": "Food fest next week: 12 stalls, all run by students. Budget ₹100 and come hungry 🍜",
    "hypedBy": [
      "u8"
    ],
    "hypeCount": 1,
    "hidden": false,
    "createdAt": "2026-12-10T12:00:00Z"
  },
  {
    "_id": "s39",
    "authorId": "u8",
    "text": "Exams start Monday. You’ve got this. Sleep is part of studying.",
    "hypedBy": [
      "u9"
    ],
    "hypeCount": 1,
    "hidden": false,
    "createdAt": "2026-12-10T15:00:00Z"
  },
  {
    "_id": "s40",
    "authorId": "u10",
    "text": "Earn ₹5000 per day from your hostel room!!! Message me now, limited seats",
    "hypedBy": [],
    "hypeCount": 0,
    "hidden": false,
    "createdAt": "2026-12-10T18:00:00Z"
  }
];

var FOLLOWS = [
  {
    "followerId": "u1",
    "followingId": "u2"
  },
  {
    "followerId": "u1",
    "followingId": "u3"
  },
  {
    "followerId": "u1",
    "followingId": "u6"
  },
  {
    "followerId": "u1",
    "followingId": "u7"
  },
  {
    "followerId": "u2",
    "followingId": "u6"
  },
  {
    "followerId": "u2",
    "followingId": "u8"
  },
  {
    "followerId": "u2",
    "followingId": "u7"
  },
  {
    "followerId": "u3",
    "followingId": "u7"
  },
  {
    "followerId": "u3",
    "followingId": "u5"
  },
  {
    "followerId": "u3",
    "followingId": "u1"
  },
  {
    "followerId": "u4",
    "followingId": "u5"
  },
  {
    "followerId": "u4",
    "followingId": "u8"
  },
  {
    "followerId": "u5",
    "followingId": "u3"
  },
  {
    "followerId": "u5",
    "followingId": "u4"
  },
  {
    "followerId": "u5",
    "followingId": "u8"
  },
  {
    "followerId": "u6",
    "followingId": "u2"
  },
  {
    "followerId": "u6",
    "followingId": "u8"
  },
  {
    "followerId": "u7",
    "followingId": "u3"
  },
  {
    "followerId": "u7",
    "followingId": "u2"
  },
  {
    "followerId": "u7",
    "followingId": "u8"
  },
  {
    "followerId": "u7",
    "followingId": "u1"
  },
  {
    "followerId": "u8",
    "followingId": "u2"
  }
];

// Helper: findUser("u3") returns Ananya, or null if there is no such user.
function findUser(userId) {
  for (var i = 0; i < USERS.length; i++) {
    if (USERS[i]._id === userId) {
      return USERS[i];
    }
  }
  return null;
}

// Helper: isFollowing("u1", "u3") is true when Meera follows Ananya in the sample data.
function isFollowing(followerId, followingId) {
  for (var i = 0; i < FOLLOWS.length; i++) {
    if (FOLLOWS[i].followerId === followerId && FOLLOWS[i].followingId === followingId) {
      return true;
    }
  }
  return false;
}
