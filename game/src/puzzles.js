// Warm Words — the six secret words and their hand-built word webs.
//
// Each puzzle is one secret word, the category shown to the player, a fun
// fact for the end screen, one "whisper" word a hint can reveal, and the
// web itself: five rings of related words, ring 1 nearest the secret.
// Every word in a web was placed by hand, so the temperatures are fair:
// if a guess is closely tied to the secret word, it is in the web and hot.

export const PUZZLES = [
  {
    target: "ocean",
    category: "The Sea",
    fact: "The Pacific Ocean alone covers more of Earth than all of its land put together.",
    whisper: "wave",
    web: {
      1: ["sea", "seas", "oceans", "brine", "deep"],
      2: ["wave", "waves", "tide", "tides", "surf", "shore", "coast", "current", "underwater", "saltwater"],
      3: ["beach", "island", "ship", "boat", "sail", "fish", "coral", "storm", "river", "lake", "water", "swim", "dive", "shell", "sand", "rain"],
      4: ["blue", "wet", "summer", "holiday", "travel", "earth", "world", "wind", "sky", "sun"],
      5: ["mountain", "desert", "forest", "fire", "snow", "space", "dream", "time", "city", "book"],
    },
  },
  {
    target: "piano",
    category: "Music",
    fact: "A grand piano holds 88 keys and more than 200 strings, pulled tighter than a small car weighs.",
    whisper: "melody",
    web: {
      1: ["keyboard", "keyboards", "upright", "grand"],
      2: ["music", "musician", "concert", "melody", "tune", "keys", "notes", "song", "play", "playing"],
      3: ["guitar", "violin", "drum", "drums", "trumpet", "flute", "sing", "singer", "band", "orchestra", "stage", "sound", "listen", "dance"],
      4: ["art", "artist", "home", "school", "lesson", "lessons", "practice", "fingers", "hands", "black", "white"],
      5: ["sport", "football", "cooking", "garden", "computer", "car", "dog", "book"],
    },
  },
  {
    target: "birthday",
    category: "Celebration",
    fact: "The song sung at this occasion is one of the most recognised songs in the English language.",
    whisper: "party",
    web: {
      1: ["party", "parties", "cake", "candles"],
      2: ["celebrate", "celebration", "gift", "gifts", "present", "presents", "balloon", "balloons", "wish", "wishes", "happy"],
      3: ["friends", "family", "music", "dance", "dancing", "sing", "singing", "fun", "surprise", "card", "cards", "invite", "invitation"],
      4: ["holiday", "christmas", "wedding", "year", "years", "age", "young", "old", "day", "today"],
      5: ["school", "work", "rain", "monday", "winter", "sleep", "money", "travel"],
    },
  },
  {
    target: "volcano",
    category: "Mountains and Fire",
    fact: "The largest known volcano is not on Earth at all — it is Olympus Mons, on Mars.",
    whisper: "lava",
    web: {
      1: ["eruption", "erupt", "lava", "magma"],
      2: ["mountain", "mountains", "fire", "smoke", "ash", "crater", "island", "hot", "heat"],
      3: ["earth", "rock", "rocks", "stone", "explosion", "explode", "danger", "dangerous", "red", "orange", "steam", "gas"],
      4: ["earthquake", "storm", "thunder", "lightning", "snow", "ice", "ocean", "sea", "sky", "sun"],
      5: ["city", "forest", "garden", "river", "lake", "desert", "animal", "plant"],
    },
  },
  {
    target: "library",
    category: "Books and Learning",
    fact: "The largest library in the world holds more than 170 million items on about 838 miles of shelves.",
    whisper: "books",
    web: {
      1: ["books", "book", "reading", "read"],
      2: ["libraries", "librarian", "shelves", "shelf", "stories", "story", "novel", "novels", "pages", "page"],
      3: ["school", "study", "studying", "learn", "learning", "quiet", "silence", "desk", "chair", "table", "author", "writer", "writing", "words", "word"],
      4: ["university", "college", "teacher", "student", "students", "knowledge", "history", "science", "computer", "building", "museum"],
      5: ["hospital", "market", "station", "park", "kitchen", "garden", "office"],
    },
  },
  {
    target: "rocket",
    category: "Space",
    fact: "A rocket's exhaust can leave the nozzle at more than ten times the speed of sound.",
    whisper: "launch",
    web: {
      1: ["spaceship", "spacecraft", "launch", "launches"],
      2: ["space", "moon", "stars", "star", "astronaut", "astronauts", "orbit", "planet", "planets", "mars", "nasa"],
      3: ["sky", "fly", "flying", "flight", "engine", "fire", "fuel", "speed", "fast", "earth", "sun", "telescope", "alien", "aliens"],
      4: ["science", "scientist", "future", "machine", "metal", "air", "airplane", "plane", "helicopter", "travel"],
      5: ["ocean", "train", "bicycle", "horse", "farm", "kitchen", "school", "book"],
    },
  },
];
