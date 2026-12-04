// Warm Words — the numbers of the game and its temperature scale.
//
// Every guess is measured against the secret word's web and lands on one
// rung of this scale. Ring 1 is the innermost circle of the web (nearest
// neighbours of the secret word); ring 5 is its cold outer edge. A word
// that is not in the web at all is FREEZING and never costs a guess.

export const MAX_GUESSES = 12;
export const START_POINTS = 1000;
export const GUESS_COST = 60;
export const HINT_COST = 150;
export const MAX_HINTS = 2;
export const WIN_BONUS_PER_UNUSED_GUESS = 40;

// ring: 1 is hottest. ring 0 means "not in the web".
export const HEAT_SCALE = [
  {
    ring: 1,
    name: "SCORCHING",
    color: "#ff3d1e",
    glow: "#ff8a5c",
    line: "Scorching! You are basically touching the word.",
  },
  {
    ring: 2,
    name: "HOT",
    color: "#ff7b1c",
    glow: "#ffb35c",
    line: "Hot — very close. Think right around that idea.",
  },
  {
    ring: 3,
    name: "WARM",
    color: "#f5a623",
    glow: "#ffd35c",
    line: "Warm. Same neighbourhood as the secret word.",
  },
  {
    ring: 4,
    name: "COOL",
    color: "#4aa3df",
    glow: "#8fc9f2",
    line: "Cool. A faint connection, nothing more.",
  },
  {
    ring: 5,
    name: "COLD",
    color: "#7f9fb8",
    glow: "#b9cfdf",
    line: "Cold. Barely in the same world as the secret word.",
  },
  {
    ring: 0,
    name: "FREEZING",
    color: "#5b7186",
    glow: "#93a9bd",
    line: "Freezing — that word is not in this word's web at all.",
  },
];

export function heatForRing(ring) {
  return HEAT_SCALE.find((heat) => heat.ring === ring) ?? HEAT_SCALE[HEAT_SCALE.length - 1];
}
